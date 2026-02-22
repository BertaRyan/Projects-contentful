import React from 'react'
import heroImg from "../../assets/hero.svg"

const Hero = () => {
  return (
    <div className="hero">
        
        <div className="hero-center">
              <div className="hero-title"><h1>Contentful CMS</h1>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas quo obcaecati sint, dolorem cum hic, ut est odio facere temporibus voluptatum natus doloribus. Dolores iusto est suscipit hic nihil. Rerum.</p></div>
                <div className="img-container">
                    <img src={heroImg} alt="Women and the browser" className="img" />
                </div>
        </div>
    </div>
  )
}

export default Hero