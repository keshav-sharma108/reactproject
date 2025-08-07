import Inputc from "./list.jsx";



const book1 =[{
    img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'iphone',
    price:'$45'
},{
     img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'nokia',
    price:'$80'
}
,{
     img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'readme',
    price:'$40'
},
{
     img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'readme',
    price:'$40'
},{
    img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'iphone',
    price:'$45'
},{
     img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'readme S3',
    price:'$70'
}
,{
     img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'samsung j3',
    price:'$450'
},
{
     img:'https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=60',
    name:'readme',
    price:'$400'
}


       
]


function Inputp(){
    return(
        <> {
            book1.map((ele)=>{
                return <Inputc  img={ele.img} name={ele.name}
                price={ele.price} />
            } )
        }
        
        </>
    )
}
export default Inputp;