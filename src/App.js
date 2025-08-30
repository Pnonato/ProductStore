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
  const [isNew, setIsNew] = useState(false);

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
      const response = await fetch("http://localhost:3333/sections");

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



  return (
    <>
      <header className="w-full h-[120px] flex flex-col justify-center bg-blue-600 shadow-md">
        <h1 className="text-[42px] text-white text-center font-bold uppercase tracking-[3px]">
          product registration
        </h1>
      </header>

      <main className="bg-gray-50 min-h-screen py-10">
        <section className="flex flex-col my-[60px] items-center">
          <article className="w-[90%] max-w-[600px] py-[40px] px-[30px] bg-white rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-[28px] text-orange-500 text-center font-semibold uppercase tracking-[2px] mb-6">
              insert new product
            </h2>
            <form className="flex flex-col items-center gap-y-[22px]">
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
              <Checkbox
                id="is-new-product-check"
                name="is-new-product-check"
                label="This product is new?"
                value={isNew}
                isChecked={isNew}
                onChange={checkIsNew}
              />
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
            <h2 className="text-[28px] text-blue-600 text-center font-medium uppercase tracking-[2px] mb-8">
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
