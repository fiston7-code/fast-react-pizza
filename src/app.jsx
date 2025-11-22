const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

export default function App() {
    return (
        <body className="font-['Roboto_Mono'] text-[#252525] font-[400] bg-[#f7f2e9] border-b-[1.6rem] border-b-[#edc84b] min-h-[100vh] p-[3.2rem] pb-[6rem]">
            <div className="m-0 auto flex flex-col items-center gap-4.8rem">
            <Header />
            <Menu />
            <Footer />
             </div>

        </body>
    );
}

function Header() {
    return(


        <header className="self-stretch">
      <h1 className="
        /* Styles du H1 */
        text-[#edc84b]      
        uppercase           
        text-center         
        text-[5.2rem]       
        font-light          
        tracking-[3px]      
        relative            
        w-full              
        block               

        /* Styles des pseudo-éléments ::before et ::after */
        before:block after:block            
        before:content-[''] after:content-[''] 
        before:h-[3px] after:h-[3px]        
        before:w-48 after:w-48              
        before:bg-[#edc84b] after:bg-[#edc84b] 
        before:absolute after:absolute      
        before:top-1/2 after:top-1/2        
        before:-translate-y-px after:-translate-y-px 

        /* Positionnement spécifique */
        before:left-0                       
        after:right-0                       
      ">
        FAST REACT PIZZA CO.
      </h1>
    </header>
    )

    }
function Menu() {
  const pizzas = pizzaData;
  const numPizza = pizzas.length
    return(
    <main className="flex flex-col items-center gap-10">  
        <h2 className="
        inline-block py-[1rem] 
        border-t-2 border-b-2 border-current 
        text-2xl uppercase tracking-[3px] font-medium
      ">our Menu</h2>
     
      
       {numPizza > 0 ? (
        <>
        <p className="text-[1.5rem] text-center leading-relaxed w-4/5">
        Authentic Italian cuisine. 6 creative dishes to choose from. All
        cooked with passion by our chef. Try our pizza!
      </p>
       <ul className="list-none grid grid-cols-2 gap-[4.8rem]"> 
        { pizzaData.map((pizza)=> <Pizza pizzaObj={pizza} key={pizza.name} />)}
      </ul>
        </>
       ): <p>we're still working on our menu, please come later</p>
      }
        </main>
    )
    }

     function Pizza(props) {
    const { pizzaObj } = props;
    return(
      <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""} flex gap-[4.2rem] items-center`}>
         <img className="w-[12rem] self-start aspect-square " src={pizzaObj.photoName} alt={pizzaObj.name} />
         <div>
           <h1>{pizzaObj.name}🍕</h1>
           <p className="italic">{pizzaObj.ingredients}</p>
           <span className="">{pizzaObj.soldOut ? "SOLD OUT" : pizzaObj.price} $</span>
         </div>
      </li>
    )
}

function Footer() {

    const hour = new Date().getHours();
    const openHour = 7;
    const closeHour = 22;
    const isOpen = hour >= openHour  && hour <= closeHour;

    // if(hour >= openHour && hour <= closeHour){
    //     return(
    //         alert("We're currently open! Come visit us or order online.")
    //     )
    // }else{
    //     return(
    //         alert("We're currently closed! Please visit us between 12:00 and 22:00.")
    //     )
    // }

    /* *************** */

  

    return(
        <footer className="text-xl">
          {isOpen ?(
            <Order closeHour={closeHour} openHour={openHour}/>
          ) :(
            <p>we're happy to welcome you from {openHour}:00 to {closeHour}:00  please come later thank you!</p>

          )}
           
        </footer>
    )

    }

    function Order({closeHour, openHour}){
      return(
           <div className="flex flex-col items-center gap-[2.4rem] mt-4">
              <p>we're open from {openHour}.00 to {closeHour}:00 come visit us or order online</p>
             <button className="bg-[#edc84b] p-[1.4rem 3.2rem;] cursor-pointer transition-all-0.2s font-medium text-2xl border-none hover:bg-[#edc84b] rounded-lg p-2">order</button>

          </div> 

      ) 
      
    }

