import React, {Component,element} from "react";
// import Button from "react-bootstrap/Button";
// import Card from "react-bootstrap/Card";
import ClothList from "./ClothList";


export default class Home extends Component {


      
        ClothDataDetails = [


  {
    "id": 1,
    "name": "Classic White T-Shirt",
    "category": "Tops",
    "price": 19.99,
    "description": "Premium cotton crew neck t-shirt, machine washable.",
    "imageUrl": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"
  },
  {
    "id": 2,
    "name": "Slim Fit Denim Jeans",
    "category": "Bottoms",
    "price": 49.99,
    "description": "Dark wash stretch denim, five-pocket styling.",
    "imageUrl": "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=800"
  },
  {
    "id": 3,
    "name": "Wool Blend Blazer",
    "category": "Outerwear",
    "price": 89.99,
    "description": "Tailored fit, two-button closure, notch lapel.",
    "imageUrl": "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800"
  },
  {
    "id": 4,
    "name": "Floral Summer Dress",
    "category": "Dresses",
    "price": 39.99,
    "description": "Lightweight viscose, knee-length, v-neckline.",
    "imageUrl": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800"
  },
  {
    "id": 5,
    "name": "Leather Crossbody Bag",
    "category": "Accessories",
    "price": 59.99,
    "description": "Genuine leather, adjustable strap, zip closure.",
    "imageUrl": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800"
  },
  {
    "id": 6,
    "name": "Running Sneakers",
    "category": "Footwear",
    "price": 74.99,
    "description": "Breathable mesh upper, cushioned sole, lightweight.",
    "imageUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
  },
  {
    "id": 7,
    "name": "Cashmere Sweater",
    "category": "Tops",
    "price": 99.99,
    "description": "Pure cashmere, ribbed cuffs and hem, crew neck.",
    "imageUrl": "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800"
  },
  {
    "id": 8,
    "name": "Cargo Shorts",
    "category": "Bottoms",
    "price": 34.99,
    "description": "Cotton twill, multiple pockets, elastic waistband.",
    "imageUrl": "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=800"
  }
]

    static defaultProps = {
        pageSize:4,
    }


    constructor(prop){
        super();
        console.log("Cloth details are displayed successfully")
        this.state = {
            ClothDataDetails: [],
            loading: false,
            page:0,
            totalResults:0
        };
    }

   
    async componentDidMount(){
        // {
        //     this.setState({loading:true})
        // }
        let mainData = await fetch(this.ClothDataDetails)

        this.setState({
            totalResults: mainData.totalResults,
            loading: true 
        });
    }






    render(){
        return (
            <>
            
            <h1 className='text-center text-danger'>Big Indian Scale</h1>
            <div className="container">
                <div className="row">
                    {/* <div className="text-center">
                        {this.state.loading && <Spinner/>}
                    </div> */}

                    
                      
                    {this.ClothDataDetails.map((element)=> {
                        return(
                            <div className="col-md-4" key={element.id}>
                             <ClothList
                        name={element.name}
                        category={element.category}
                        price={element.price}
                        description={element.description}
                        imageUrl={element.imageUrl}
                        />
                    </div>
                        )
                    })}
                </div>
            </div>

            </>
  );
    }
  
}

 
