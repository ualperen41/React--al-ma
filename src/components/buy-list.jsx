import { useState } from "react";

const BuyList = () => {
  const [product, setProduct] = useState("");
  return (
    <div>
      <h1>Satın Alınacaklar</h1>

      <div>
        <input
          type="text"
          placeholder="ürün adı"
          onChange={(e) => setProduct(e.target.value)}
        />

        <button>Ekle</button>
      </div>

      <ul>
        <li>1</li>
        <li>2</li>
        <li>3</li>
      </ul>
    </div>
  );
};
export default BuyList;
