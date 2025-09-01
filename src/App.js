import FunctionComp from "./diffrence/function-comp";
import ClassComp from "./diffrence/class-comp";
import Counter from "./components/counter";
import Lamb from "./components/lamb";
import BuyList from "./components/buy-list";
function App() {
  return (
    <div>
      <h1>Anasayfa</h1>

      <FunctionComp title="Bu Bir Fonksiyonel Bileşen" />
      <ClassComp title="Bu Bir Class Bileşenidir" />

      <Counter />
      <Lamb />
      <BuyList />
    </div>
  );
}
export default App;
