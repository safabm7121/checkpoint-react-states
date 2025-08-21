import React, { Component } from 'react'
import { Button, Card } from 'react-bootstrap';

export default class Profile extends Component {
  // state initialization 
    constructor(props) {
    super(props);
    this.state = {
      Profile: {
        name: "Rhea Ripley",
        bio: "Rhea Ripley ... Demi Bennett born 11 October 1996 is an Australian professional wrestler. As of July 2017, she is signed to WWE, where she performs on the Raw brand under the ring name Rhea Ripley",
        profession: "wwe wrestler",
        imagesrc: "https://cdn.wrestletalk.com/wp-content/uploads/2024/01/rhea-ripley-january-16-a.jpg",
      },
    };
  }
  render() {
    return (
      <div className="container mt-5 text-center d-flex justify-content-center">
        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src={this.state.Profile.imagesrc}
          />
          <Card.Body>
            <Card.Title> {this.state.Profile.name}</Card.Title>
            <Card.Text>
              {this.state.Profile.bio}
            </Card.Text>
            <Card.Text> {this.state.Profile.profession}  </Card.Text>
            <Button
              variant="dark"
              // Link to more details
              href="https://en.wikipedia.org/wiki/Rhea_Ripley"
            >
              more details
            </Button>
          </Card.Body>
        </Card>
      </div>
    );
  }
}
