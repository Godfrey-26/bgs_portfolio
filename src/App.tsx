import './styles/main.css'
import ListingStyle from './utils/icons_utils'

const icons = {
        "html": "html5-logo-svgrepo-com.svg",
        "css3": "css3-svgrepo-com.svg",
        "javascript":"js-svgrepo-com.svg",
        "php": "php-file-svgrepo-com.svg",
        "python":"python-127-svgrepo-com.svg",
        "java": "java-svgrepo-com.svg",
        "arduino": "arduino-svgrepo-com.svg"    
   }

const list = {
     "STEM & Robotics": "Design and teach advanced robotics and computer science curricula.",
     "AgTech & IoT": "Prototype smart agricultural hardware and sensor-driven solutions.",
     "Biotech & Software": "Combine software development with research in agricultural biotechnology."
}   
function App() {
  return (
    <>
    <main className="main">
     {/* landing page  */}
      <div className='bgs'></div>
      {/* Introduction - myself */}
      <div className="profile" id="profilecontainer">
        <div className="contents">
           <div className="name lastname">Sithole</div>
           <div className="name middle">Godfrey</div>
           <div className="name first">Blessing</div>
        </div>
      </div>
      {/* Tech stack */}
       <div className="content-drawer">
        
        <div className="wrap-content">
          {/*  */}
            <div className="contents-tech-stack">
                <div className="section-title">
                    <h2>Technical Stack</h2>
                </div>
                
                <ListingStyle obj={icons} classname='listing-tech' children_classname='list-thumb'  category='image'/>
            </div>
            {/*  */}
            <div className="wrapper">
                    <div className="section-title explore">
                        <h2>About</h2>
                    </div>
                    <div className="card">
                      <div className="card-body">
                            <div className="card-title text">
                              <h3>Forensic Scientist | Robotics Instructor | AgTech Innovator</h3>
                            </div>
                            <p className="text">
                              I am a multidisciplinary scientist, technologist, and educator working at the intersection of biology and hardware innovation. Backgrounded in Forensic Science (biochemistry and toxicology), I apply analytical rigor to software development, embedded systems, and STEM education.
                            </p> 
                            <p className='text'>
                              What I Do:
                            </p> 
                            <ListingStyle obj={list} classname='listing-item' children_classname='list-item' category='list' />  
                            <p className='text'>
                            Driven by curiosity and code, I build practical, tech-driven solutions for real-world impact.
                            </p>
                            
                      </div>
                      
                    </div>
            </div>
            

                  {/* Projects section */}
            <div className="projects-section">
                  <div className="title">
                    <h2>Projects</h2>
                  </div>
                  {/* thumbs */}
                  <div className="thumbs">
                        <div className="card">
                                <div className="card-image">
                                  <img src="./bgs.jpeg" alt="" />
                                </div>
                                
                        </div>
                        
                        <div className="card">
                                <div className="card-image">
                                  <img src="./bgs.jpeg" alt="" />
                                </div>
                                
                        </div>
                        
                        <div className="card">
                                <div className="card-image">
                                  <img src="./bgs.jpeg" alt="" />
                                </div>
                                
                        </div>

                  </div>
                  <div className="explore">
                      <a href="http://">Explore</a>
                  </div>
            </div>
            
        </div>
        
        
       </div>
      
      

    </main>
      
    </>
  )
}

export default App
