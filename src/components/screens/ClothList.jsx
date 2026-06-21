import React, {Component} from 'react'
import Button from 'react-bootstrap/Button';

export default class ClothList extends Component{
    render(){
        let {name,category,price,description,imageUrl} = this.props
        return(
            <>
                <div className='container mt-4'>
                    <div className="card">
                        <img src={imageUrl} alt="not found" className="card-img-top"/>

                        <div className="card-body">
                           <h4 className="card-title text-success">{name}</h4> 
                           <h5 className='card-subtitle'>{category}</h5>
                           <p className="card-text">{description}</p>
                           <h5 className='card-text' variant='success'>{price}</h5>
                           <hr/>
                           <Button id='add2cart' variant="dark" onClick={this.props.onAddToCart}>
                            Add to Cart
                           </Button>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}

 
