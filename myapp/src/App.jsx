import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const produits=[
    {id:1,produit:"produit1",marque:"marque1",prix:145},
    {id:2,produit:"produit2",marque:"marque2",prix:3}
  ]
  const [selectedId,setSelectedId]=useState(null)
  const [panier,setPanier]=useState([])
  const [quantite,setQuantite]=useState(0)
  const selectedProduct=produits.find(p=>p.id===selectedId)
const addProduct=()=>{
if(!selectedProduct) return true;
setPanier([...panier,{...selectedProduct,quantite}])
}
const total=panier.reduce((sum,item)=>sum+(item.prix*item.quantite),0)




  return(
    <>
    <select onChange={(e)=>{setSelectedId(Number(e.target.value))}}>
      <option value="">----choisir produit----</option>
      {produits.map(
        prdt=>(
          <option value={prdt.id} key={prdt.id}>{prdt.produit}</option>
        )
          
        
      )}
      
    </select>
{selectedProduct&&
<div>
  Marque: <input value={selectedProduct.marque} readOnly/><br></br>
  Prix: <input value={selectedProduct.prix} readOnly /><br></br>
  quantite: <input type='number' value={quantite} onChange={(e)=>(setQuantite(Number(e.target.value)))}/><br></br>
  <button  onClick={()=>{addProduct(selectedProduct.id)}}>ajouter</button>
  </div>}
    <h3>Panier</h3>
    <ul>
      {panier.map((item,index)=>(
        <li key={index}>
          {item.produit} - {item.marque} - {item.prix}DH x {item.quantite}
        </li>
      ))
       
      }
    </ul>
  <span>Total à payer:{total}</span>  
    </>
  )

}

export default App
