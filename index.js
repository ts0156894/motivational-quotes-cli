import axios from "axios";
//^had a lot of trouble with the api until I added this.  I also had to go into the package.json and change the type to module to make it work?  But we got it functional!

const localQuotes = [
  { q: "\"Inspiration exists, but it has to find you working.\" - Pablo Picasso" },
  { q: "\"Genius is one percent inspiration and ninety-nine percent perspiration.\" - Thomas Edison" },
  { q: "\"Amateurs sit and wait for inspiration, the rest of us just get up and got to work.\" - Stephen King" },
  { q: "\"Inspire yourself to be great. Being good isn't good enough.\" - Gurbaksh Chahal" },
  { q: "\"Always keep your eyes open. Keep watching. Because whatever you see can inspire you.\" - Grace Coddington" },
  { q: "\"To be heroic is to be courageous enough to die for something; to be inspirational is to be crazy enough to live a little.\" - Criss Jami" },
  { q: "\"You can't wait for inspiration. You have to go after it with a club.\" - Jack London" },
  { q: "\"Instead of being intimidated by the limitations, be inspired to find new ways around them.\" - Ralph Marston" },
];
//localQuote array for extra credit.  Each of these was taken from the API under their keyword for inspiration to match the theme


async function getQuote() {
  try {
    const response = await axios.get("https://zenquotes.io/api/random");
    const { q: quote, a: author } = response.data[0];
    //api call using q and a as described by api documentation
    console.log('\x1b[33m%s\x1b[0m', "📖 Here's a motivational quote for you:");
    console.log('\x1b[34m%s\x1b[0m', `"${quote}" - ${author}`);
    //Extra Credit: console logs should change color and display book emoji.  Line one should be yellow, quote should be blue
  } catch (error) {
    console.log('\x1b[31m%s\x1b[0m', "API currently unavailable.");
    console.log('\x1b[33m%s\x1b[0m', "📖 Let me find one in my local library...");
    //Extra Credit: add red color to api unavailable line, then run the next line in yellow
    const { q: quote} = getRandomQuote();
    //Extra Credit: call function for random quote to be generated from array at beginning of doc
    console.log('\x1b[34m%s\x1b[0m', quote);
    //Extra Credit: console.log of quote should be blue like successful call.
  }

}
 
getQuote();
//^ call the function

function getRandomQuote() {
  return localQuotes[Math.floor(Math.random() * localQuotes.length)];
}
//Extra Credit: randomized result from array
