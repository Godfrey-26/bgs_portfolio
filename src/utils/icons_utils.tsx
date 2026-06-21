
export default function TechBranding(){
   const icons = {
        "html": "html5-logo-svgrepo-com.svg",
        "css3": "css3-svgrepo-com.svg",
        "javascript":"js-svgrepo-com.svg",
        "php": "php-file-svgrepo-com.svg",
        "python":"python-127-svgrepo-com.svg",
        "java": "java-svgrepo-com.svg",
        "arduino": "arduino-svgrepo-com.svg"    
   }

   return(
               <ul className="listing-tech">
                    {Object.entries(icons).map(([k,v], i)=>(
                        <li className="list-thumb" key={i}><img src={`/svg_icons/${v}`} alt={k} width={30} height={30}/></li>       
                    ))}
                </ul>
   )
}