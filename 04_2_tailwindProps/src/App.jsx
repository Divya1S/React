import Card from "./components/Card"

function App() {

  return (
    <Card
      img="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600"
      imgAlt="Lake view"
      eyebrow="Private Villa"
      title="Relaxing ALL-Inclusive Resort"
      pricing="$299 USD per night"
      url="#"
    />
  )
}

export default App

// Tailwind CSS setup with Card component using props

// - Set up Tailwind v4 with the Vite plugin
// - Made a reusable Card component from the Tailwind docs example
// - Passed image, title, pricing and link as props from App