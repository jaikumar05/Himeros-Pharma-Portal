import { GoogleGenAI } from '@google/genai';
import { prisma } from '../prisma';

const ai = new GoogleGenAI({});

export async function processDoctorRequest(userId: string, requestText: string, doctorName: string) {
  // 1. Fetch available products
  const products = await prisma.product.findMany({
    where: { status: 'Active' }
  });
  
  // 2. Build the prompt
  const productCatalog = products.map(p => `ID: ${p.id}, Name: ${p.name}, SalePrice: ${p.salePrice}`).join('\n');
  
  const prompt = `
  You are an AI Medical Representative. A doctor has requested medicines in natural language.
  Extract the medicines and their requested quantities, and match them to the provided Product Catalog.
  Return a raw JSON array (do not wrap in markdown or backticks) of objects, each containing:
  - productId (string, matching the ID from catalog)
  - quantity (number)
  
  Doctor's Request: "${requestText}"
  
  Product Catalog:
  ${productCatalog}
  `;
  
  // 3. Call LLM
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: prompt,
  });
  
  // 4. Parse the response
  let responseText = response.text || "[]";
  let items = [];
  try {
    items = JSON.parse(responseText);
  } catch(e) {
    const match = responseText.match(/\[.*\]/s);
    if (match) {
      items = JSON.parse(match[0]);
    } else {
      throw new Error("Failed to parse LLM response: " + responseText);
    }
  }
  
  // 5. Build order and items
  let total = 0;
  let orderItems = [];
  let medicineSummary = [];
  
  for (const item of items) {
    const prod = products.find(p => p.id === item.productId);
    if (prod) {
      const price = prod.salePrice;
      const itemTotal = price * item.quantity;
      total += itemTotal;
      
      orderItems.push({
        productId: prod.id,
        productName: prod.name,
        quantity: item.quantity,
        price: price
      });
      medicineSummary.push(`${prod.name} (x${item.quantity})`);
    }
  }
  
  if (orderItems.length === 0) {
    throw new Error("No matching products found in the request.");
  }
  
  // 6. Create Order and DoctorRequest
  const order = await prisma.order.create({
    data: {
      orderedBy: doctorName,
      userId: userId,
      role: 'Doctor',
      status: 'Pending',
      total,
      products: orderItems.length,
      medicine: medicineSummary.join(', '),
      items: {
        create: orderItems
      }
    }
  });
  
  await prisma.doctorRequest.create({
    data: {
      userId,
      request: requestText
    }
  });
  
  return order;
}
