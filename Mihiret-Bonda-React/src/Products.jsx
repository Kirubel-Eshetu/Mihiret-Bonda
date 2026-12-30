import React from "react";
import "./Products.css";

const Products = () => {
  return (
    <section id="product_service">
      <h2>Products & Services 👕👟</h2>
      <article>
        <p>
          We serve the following products and services at Mihiret Bonda
          Store:
        </p>
        <ul className="services">
          <div className="adultcloth grid grid-cols-2 gap-2 mb-5">
            <img
              src="adult-man-t.jpg"
              alt="Adult man shirt"
              className="w-full h-48 object-cover rounded-lg"
            />
            <img
              src="adult-man-u.jpg"
              alt="Adult man pant"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
          <div className="adultWCloth grid grid-cols-2 gap-2">
            <img
              src="adult-woman-t.jpg"
              alt="Adult woman shirt"
              className="w-full h-48 object-cover rounded-lg"
            />
            <img
              src="adult-woman-s.jpg"
              alt="Adult woman skirt"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
          <li>
            <strong>Adult man and woman bonda cloths</strong>
          </li> 
          <br /><br /><br />
          <div className="adultMShoe grid grid-cols-3 gap-2">
            <img
              src="adult-m-shoe.jpg"
              alt="Adult man shoe"
              className="rounded-lg w-full h-40"
            />
            <img
              src="adult-w-shoe.jpg"
              alt=""
              className="rounded-lg w-full h-40"
            />
          </div>
          <li>
            <strong>Adult man and woman bonda shoes</strong>
          </li>
          <br /><br /><br />

            <div className="childShoe grid grid-cols-3 gap-2">
              <img src="child-cloth.jpg" alt="Child Cloth" className="rounded-lg w-full"/>
              <img src="child-shoe.jpg" alt="Child Shoe" className="rounded-lg w-full "/>
            </div>
            <li>
            <strong>Children cloths and shoes</strong>
          </li> <br /><br /><br />

          <div className="detergents flex justify-center">
            <img src="detergents.jpg" alt="Detergents with different Liter Sizes" className="h-80 w-96 rounded-lg"/>
          </div>
          <li>
            <strong>Detergents for cloths and utensils</strong>
          </li>
          <br /><br /><br />

          <div className="flex justify-center">
          <img src="ethio-telecom-airtime.jpg" alt="Ethiotelecom airtime at Mihiret Bonda" className="h-80 w-96 rounded-lg" />
          </div>
          <li>
            <strong>
              Ethio-telecom airtime and packages with desired amounts
            </strong>
          </li>
          <li>
            <strong>Telebirr agent services</strong>
          </li>
          <li>
            <strong>
              Electricity, water, airlines and National Id printing payments
            </strong>
          </li>
          <br /><br /><br />

          <div className="safaricomService flex justify-center">
            <img src="safaricom-airtime.jpg" alt="Safaricom Services" className="h-80 w-96 rounded-lg"/>
          </div>
          <li>
            <strong>Safaricom airtime and packages with desired amounts</strong>
          </li>
          <li>
            <strong>M-Pesa agent services</strong>
          </li>
        </ul>
      </article>
    </section>
  );
};

export default Products;
