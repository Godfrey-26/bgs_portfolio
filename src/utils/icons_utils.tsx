interface Resource{
    obj: Record<string, string>;
    classname: string;
    children_classname: string
}

export default function ListingStyle({obj, classname, children_classname } :  Resource) {
   

   return(
               <ul className={classname}>
                    {Object.entries(obj).map(([k,v], i)=>(
                        <li className={children_classname} key={i}><img src={`/svg_icons/${v}`} alt={k} width={30} height={30}/></li>       
                    ))}
                </ul>
   )
}