import Card from "./components/Card"

function App() {

  const owner = {
    username: "Divya",
    age: 20
  }

  const paymentOptions = ["Apple Pay", "Paypal", "Credit Card"];

  return (
    <>
    <Card
      img="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600"
      imgAlt="Lake view"
      eyebrow="Private Villa"
      title="Relaxing ALL-Inclusive Resort"
      pricing="$299 USD per night"
      url="#"
      owner={owner.username}
      paymentOptions={paymentOptions}
      />
    <Card
      img="https://images.unsplash.com/photo-1790274742526-7352f211a403?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D"
      imgAlt="Coastal view"
      eyebrow="Private Villa"
      title="Relaxing ALL-Inclusive Resort"
      pricing="$399 USD per night"
      url="#"
      owner={owner.username}
      paymentOptions={paymentOptions}
      />
    </>
  )
}

export default App

// Tailwind CSS setup with Card component using props

// - Set up Tailwind v4 with the Vite plugin
// - Made a reusable Card component from the Tailwind docs example
// - Passed image, title, pricing and link as props from App

// Reused Card with owner and payment props, list rendering with map and default prop values

// - Rendered two Cards inside a Fragment
// - Passed the owner name and paymentOptions array as props
// - Rendered paymentOptions with .map() and key inside Card
// - Added default prop values for missing data