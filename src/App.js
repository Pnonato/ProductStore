import { useEffect, useState } from "react";
import Input from "./components/input";
import DropDown from "./components/drop-down";
import Button from "./components/button";
import Checkbox from "./components/checkbox";
import Section from "./components/section";
import Swal from "sweetalert2";

export default function App() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("");

  const [sections, setSections] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);

  const [selectedSection, setSelectedSection] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");

  useEffect(() => {
    getSections();
    getBrands();
    getProducts();
  }, []);

  async function getSections() {
    try {
      const response = await fetch("/sections");

      if (!response.ok) {
        throw new Error("Internal error");
      }

      const data = await response.json();

      if (data.length > 0) {
        setSections(data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getBrands() {
    try {
      const response = await fetch("/brands");

      if (!response.ok) {
        throw new Error("Internal error");
      }

      const data = await response.json();

      if (data.length > 0) {
        setBrands(data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getProducts() {
    try {
      const response = await fetch("/products");

      if (!response.ok) {
        throw new Error("Internal error");
      }

      const data = await response.json();

      if (data.length > 0) {
        setProducts(data);
      }
    } catch (error) {
      console.log("Error", error);
    }
  }

  async function addProduct() {
    try {
      if (!validateForm()) {
        throw new Error("Fill in all the form fields to register a product.");
      }

      let data = {
        section: selectedSection,
        brand: selectedBrand,
        brandLogo: brands.find(brand => brand.id === selectedBrand)?.logo || "",
        name: name,
        price: price,
        condition: condition,
      };

      const response = await fetch("/products", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error("Internal error");
      }

      const newProduct = await response.json();

      setProducts([
        ...products,
        newProduct
      ]);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "A new product has been successfully registered.",
      });

      clearForm();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oopss...",
        text: error.message,
      });
    }
  }

  const onChangeName = event => {
    setName(event.target.value);
  };

  const onChangePrice = event => {
    setPrice(event.target.value);
  };

  const onChangeSection = event => {
    setSelectedSection(event.target.value);
  };

  const onChangeBrand = event => {
    setSelectedBrand(event.target.value);
  };

  const validateForm = () => {
    if (!name || !price || !selectedBrand || !selectedSection || !condition) {
      return false;
    }

    return true;
  };

  const clearForm = () => {
    setName("");
    setPrice("");
    setCondition("");
    setSelectedBrand("");
    setSelectedSection("");
  };
  
  return (
    <>
      <header className="w-full h-[120px] flex flex-col justify-center bg-sky-600 shadow-md">
        <h1 className="text-[42px] text-white text-center font-bold uppercase tracking-[3px]">
          product registration
        </h1>
      </header>

      <main className="bg-blue-50 min-h-screen py-10">
        <section className="flex flex-col my-[60px] items-center">
          <article className="w-[90%] max-w-[600px] py-[40px] px-[30px] bg-white rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-[28px] text-sky-500 text-center font-semibold uppercase tracking-[2px] mb-6">
              insert new product
            </h2>
            <form className="flex flex-col items-center gap-y-[22px]" onSubmit={e => e.preventDefault()}>
              <Input
                id="name"
                name="name"
                type="text"
                label="Name"
                placeholder="TV"
                value={name}
                onChange={onChangeName}
              />
              <Input
                id="price"
                name="price"
                type="number"
                label="Price"
                placeholder="$ 300.00"
                value={price}
                onChange={onChangePrice}
              />
              <DropDown
                id="section"
                name="section"
                label="Section"
                value={selectedSection}
                options={sections}
                onChange={onChangeSection}
              />
              <DropDown
                id="brand"
                name="brand"
                label="Brand"
                value={selectedBrand}
                options={brands}
                onChange={onChangeBrand}
              />
              <div className="flex gap-x-6">
                <Checkbox
                  id="is-new-product-check"
                  name="condition"
                  label="New"
                  isChecked={condition === "new"}
                  onChange={() => setCondition("new")}
                />
                <Checkbox
                  id="is-used-product-check"
                  name="condition"
                  label="Used"
                  isChecked={condition === "used"}
                  onChange={() => setCondition("used")}
                />
              </div>
              <Button
                id="insert-product"
                type="button"
                text="Insert"
                onClick={addProduct}
              />
            </form>
          </article>
        </section>

        <section>
          <article>
            <h2 className="text-[28px] text-sky-500 text-center font-medium uppercase tracking-[2px] mb-8">
              list of the products
            </h2>
            <div className="flex flex-col gap-y-[60px] my-[40px] mx-[40px]">
              {products.length > 0 ? (
                sections.map((section, index) =>
                  products.filter(product => product.section === section.id).length > 0 ? (
                    <Section
                      key={index}
                      title={section.name}
                      items={products.filter(product => product.section === section.id)}
                    />
                  ) : null
                )
              ) : (
                <p className="text-[18px] text-gray-500 text-center">
                  No products registered.
                </p>
              )}
            </div>
          </article>
        </section>
      </main>
    </>
  );
}
