import React from "react";
import products from "../products";
import { useParams, Link } from "react-router-dom";
import { Row, Col, Image, ListGroup, Card, Button } from "react-bootstrap";

export default function ProductDetailScr({ match }) {
  const { id } = useParams();

  const product = products.find((p) => p.id === id);

  return (
    <>
      <div>
        <Link to="/" className="btn btn-dark my-3">
          Go Back
        </Link>
        <Row>
          <Col md={6}>
            <Card.Img src={product.image} alt={product.name} fluid/>
          </Col>
          <Col md={3}>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h3>{product.name}</h3>
              </ListGroup.Item>

              <ListGroup.Item>
                <h5>
                  Rating : {product.rating} | No.of reviews :{" "}
                  {product.numReviews}
                </h5>
              </ListGroup.Item>

              <ListGroup.Item>
                <h5>Price : {product.price}</h5>
              </ListGroup.Item>

              <ListGroup.Item>
                <p>Description : {product.description}</p>
              </ListGroup.Item>
            </ListGroup>
          </Col>

          <Col md={3}>
            <Card>
              <ListGroup variant="flush">
                <ListGroup.Item>
                <Row>
                  <Col>Status</Col>

                  <Col>
                    {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
                  </Col>
                  </Row>
                  </ListGroup.Item>

                  <ListGroup.Item>
                    <Row>
                  <Col>Category</Col>
                  <Col>{product.Category}</Col>
                  </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                  <Row>
                  <Col>
                    <Button className="btn-block" disabled={product.countInStock===0} type='button'>Add to Cart</Button>
                  </Col>
                </Row>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
}
