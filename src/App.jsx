import './App.css'

function App() {

  return (
    <>
    <section style={{textAlign: 'center'}}>
    <header style={{display: 'flex', justifyContent: 'space-evenly'}}>
        <img height={30} width={100} src="https://zerodha.com/static/images/logo.svg" alt="Logo" />
        <nav style={{display: 'flex', gap: '20px'}}>
          <a href="">Signup</a>
          <a href="">About</a>
          <a href="">pricing</a>
          <a href="">Product</a>
          <a href="">Support</a>
        </nav>
      </header>
      <img src="https://zerodha.com/static/images/landing.svg" alt="" />
      <h2>Invest is Everything</h2>
      <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
      <button id="btn">Signup</button>
    </section>
    </>
  )
}

export default App
