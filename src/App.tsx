import './custom.css'
import TechBranding from './utils/icons_utils'

function App() {
  return (
    <>
    <main className="main">
     {/* landing page  */}

      {/* Introduction - myself */}
      <div className="profile" id="profilecontainer">
        <div className="contents">
           <div className="name lastname"><p>Sithole</p></div>
           <div className="name middle"><p>Godfrey</p></div>
           <div className="name first"><p>Blessing</p></div>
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
                
                <TechBranding />
            </div>
            {/*  */}
            <div className="wrapper">
                    <div className="section-title explore">
                        <h2>Explore</h2>
                    </div>
                    <div className="card">
                      <div className="card-body">
                          <p className="text">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Soluta aut eaque, dolorum est nostrum aliquid minima corporis quisquam quod officia optio facilis aspernatur quibusdam beatae vitae quo accusamus ipsam ut?</p>
                      </div>
                      
                    </div>
            </div>
            
        </div>
        
        
       </div>
      
      {/* contacts */}

    </main>
      
    </>
  )
}

export default App
