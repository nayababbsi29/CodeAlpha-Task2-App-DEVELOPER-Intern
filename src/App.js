import React, { useState } from "react";
import "./App.css";

function App() {

  const quotes = [

    { text:"Believe you can and you're halfway there.", author:"Theodore Roosevelt" },

    { text:"Dream big and dare to fail.", author:"Norman Vaughan" },

    { text:"Success is not final, failure is not fatal.", author:"Winston Churchill" },

    { text:"Stay hungry, stay foolish.", author:"Steve Jobs" },

    { text:"Everything you can imagine is real.", author:"Pablo Picasso" },

    { text:"It always seems impossible until it's done.", author:"Nelson Mandela" },

    { text:"The best way to predict the future is to create it.", author:"Peter Drucker" },

    { text:"Don't wait. The time will never be just right.", author:"Napoleon Hill" },

    { text:"Success is the sum of small efforts repeated daily.", author:"Robert Collier" },

    { text:"Hard work beats talent when talent doesn't work hard.", author:"Tim Notke" },

    { text:"Never stop learning.", author:"Malcolm X" },

    { text:"Be yourself; everyone else is already taken.", author:"Oscar Wilde" },

    { text:"Small steps every day.", author:"Lao Tzu" },

    { text:"Great things never come from comfort zones.", author:"Roy T. Bennett" },

    { text:"Dream it. Wish it. Do it.", author:"Walt Disney" },

    { text:"Stay positive, work hard, make it happen.", author:"Lou Holtz" },

    { text:"Make today amazing.", author:"Roy T. Bennett" },

    { text:"Be stronger than your excuses.", author:"Benjamin Franklin" },

    { text:"Nothing worth having comes easy.", author:"Theodore Roosevelt" },

    { text:"You are capable of amazing things.", author:"Maya Angelou" },

    { text:"Every moment is a fresh beginning.", author:"T.S. Eliot" },

    { text:"Action is the foundational key to success.", author:"Pablo Picasso" },

    { text:"Do one thing every day that scares you.", author:"Eleanor Roosevelt" },

    { text:"Try to be a rainbow in someone's cloud.", author:"Maya Angelou" },

    { text:"The secret of getting ahead is getting started.", author:"Mark Twain" },

    { text:"Well begun is half done.", author:"Aristotle" },

    { text:"Turn your wounds into wisdom.", author:"Oprah Winfrey" },

    { text:"The future belongs to those who prepare for it today.", author:"Malcolm X" },

    { text:"Life is trying things to see if they work.", author:"Ray Bradbury" },

    { text:"Do what you can with all you have.", author:"Theodore Roosevelt" }

  ];



  const [quote, setQuote] = useState(quotes[0]);



  const getNewQuote = () => {

    let random;

    do {

      random = Math.floor(Math.random() * quotes.length);

    }

    while (quotes[random].text === quote.text);

    setQuote(quotes[random]);

  };



  const copyQuote = () => {

    navigator.clipboard.writeText(

      `"${quote.text}" - ${quote.author}`

    );

    alert("Quote copied successfully 📋");

  };



  const shareQuote = () => {

    const text = `"${quote.text}" - ${quote.author}`;

    if (navigator.share) {

      navigator.share({

        title: "InspireMe",

        text: text

      });

    }

    else {

      navigator.clipboard.writeText(text);

      alert("Quote copied. You can share it now 📤");

    }

  };



  return (

    <div className="container">

      <div className="circle one"></div>

      <div className="circle two"></div>



      <div className="card">

        <h1>

          ✨ InspireMe

        </h1>



        <p className="quote">

          ❝ {quote.text} ❞

        </p>



        <h3>

          — {quote.author}

        </h3>



        <button

          className="mainBtn"

          onClick={getNewQuote}

        >

          ✨ New Quote

        </button>



        <div className="btns">

          <button

            className="smallBtn"

            onClick={copyQuote}

          >

            📋 Copy

          </button>



          <button

            className="smallBtn"

            onClick={shareQuote}

          >

            📤 Share

          </button>

        </div>



        <p className="footer">


        ✦ Random-Quote-Generator-App 
        ✦ Developed by Nayab Jabbar
         

        </p>

      </div>

    </div>

  );

}

export default App;