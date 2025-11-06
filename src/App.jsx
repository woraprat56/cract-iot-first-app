import React from 'react'
import Showhey from './Showhey.jsx'

export default function App() {
  const iotwow = {taxtAlign: "center", color: "red"};
  return (
    <>
    {/* <h1 style= "color:pink, taxtAlign: center"> เขียนใน Jsx ไม่ได้*/}
      <h1 style={{ color: "pink", taxtAlign: "center" }}>
        Woraprat Khrattamkham
      </h1>
      <hr />
      <p style = {iotwow}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque,
        soluta.
      </p>
      <h3>MINT MINT MINT
      </h3>
      <p style = {iotwow}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores, a!
      </p>
      <hr />
      <span>มหาลัยเอเชียอาคเนย์
      </span>
    </>
  );
}