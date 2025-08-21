import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./Components/NavBar";
import { Button } from "react-bootstrap";
import Profile from "./Components/Profile";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showProfile: false,
    // Timer state
      timer: 0,
    };
    this.intervalId = null;
  }

  // Clear interval when component unmounts
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }
  // Start and stop timer methods
  startTimer = () => {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timer: prevState.timer + 1,
      }));
    }, 1000);
  };

  stopTimer = () => {
    clearInterval(this.intervalId);
  };

  toggleProfile = () => {
    this.setState((prevState) => {
      const willShow = !prevState.showProfile;

      if (willShow) {
        this.stopTimer();
        this.setState({ timer: 0 }, () => this.startTimer());
      } else {
        this.stopTimer();
      }

      return { showProfile: willShow };
    });
  };

  render() {
    const { showProfile, timer } = this.state;

    return (
      <div>
        <NavBar course="react state" />

        <div className="container mt-5 text-center">
          <Button onClick={this.toggleProfile}  variant="dark" className="mb-3">
            {showProfile ? "Hide" : "Show"} Profile
          </Button>
          {showProfile && (
            <div className="mt-2">
              <strong> timer:</strong> {timer} seconds
            </div>
          )}
          {showProfile &&  <Profile/>}
        </div>
      </div>
    );
  }
}
