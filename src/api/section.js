export default function handler(req, res) {
  const sections = [
    { id: "0", name: "Computadores" },
    { id: "1", name: "Acessórios" },
    { id: "2", name: "Impressoras" },
    { id: "3", name: "Games" },
    { id: "4", name: "Gadgets" },
  ];

  res.status(200).json(sections);
}
