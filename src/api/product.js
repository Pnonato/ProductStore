let products = [];

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(products);
  }

  if (req.method === 'POST') {
    const product = req.body;
    products.push(product);
    return res.status(201).json(product);
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
