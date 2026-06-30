interface Resource{
    obj: Record<string, string>;
    classname: string;
    children_classname: string;
    category: string;
}

export default function ListingStyle({obj, classname, children_classname, category } :  Resource) {
                        let content;
                        switch (category) {
                            case "image":
                                  content =  Object.entries(obj).map(([k,v], i)=>(
                                        <li className={children_classname} key={i}>
                                            <img src={`/svg_icons/${v}`} alt={k} width={30} height={30}/>
                                        </li>       
                                     ))
                                break;
                        
                            default:
                                  content =   Object.entries(obj).map(([k,v], i)=>(
                                        <li className={children_classname} key={i}>
                                            <p id={k} className="text">{v}</p>
                                        </li>       
                                     )) 
                                break;
                        }

   return(
              
               <ul className={classname}>
                {content}
                </ul>
   )
}

