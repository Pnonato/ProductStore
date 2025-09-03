export default function handler(req, res) {
  const sections = [
    { id: "0", name: "Computers" },
    { id: "1", name: "Accessories" },
    { id: "2", name: "Printers" },
    { id: "3", name: "Games" },
    { id: "4", name: "Gadgets" },
  ];

  res.status(200).json(sections);
}
