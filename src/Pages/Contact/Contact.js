import React, { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import emailjs from "emailjs-com";
import { Card, FormGroup, Input, Label, Spinner } from "reactstrap";
import { MdMail, MdPhone } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import "./Contact.css";
import AnimatedSection from "../../components/AnimatedSection";
const ContactUS = () => {
  const [preloader, setPreloader] = useState(false);
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    setPreloader(true);
    emailjs
      .sendForm(
        "service_917ebgw",
        "template_bdpzcw6",
        form.current,
        "RejiEhq9rHgm0lPFZ"
      )
      .then(
        (result) => {
          setPreloader(false);
          Swal.fire({
            icon: "success",
            title: "Message Sent Successfully",
          });
        },
        (error) => {
          setPreloader(false);
          console.log(error.text);
          Swal.fire({
            icon: "error",
            title: "An error occurred",
            text: error.text,
          });
        }
      );
    form.current.reset();
  };
  return (
    <>
      <AnimatedSection animationType="translateY" animationDistance="300px">
        <div className="contact-section">
          <div className="contact-content">
            <h1>Contact Us</h1>
            <h2>Contact for Premium Business Services</h2>
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection
        animationType="translateY"
        animationDistance="300px"
        threshold="0.1"
        direction="down"
      >
        <div className="contact-container">
          <div className=" infoContainer text-start">
            {/* <h6 className="">STAY TUNED WITH US</h6> */}
            <h2 className="py-2">
              Get Information & Lets Get In Touch With Our Team
            </h2>
            <div className="mt-4">
              <h6>Reach us</h6>
              <Card className="pt-1 pb-3 cards">
                <h5 className="d-flex mb-0">
                  <div>
                    <FaLocationDot className="location-icon" />
                  </div>
                   <b>
                    KENYA,Nairobi,Thika,
                    
                  </b>
                </h5>
              </Card>
              <Card className="py-3 cards">
                <h5 className="d-flex mb-0">
                  <MdMail className="" />
                  <b>bikssoftwares@gmail.com</b>
                
                </h5>
              </Card>
              <Card className="py-3 cards">
                <h5 className="d-flex mb-0">
                  <MdPhone className="" />
                  <b>+254 (0) 113 914 306</b>
                </h5>
              </Card>
              <Card className="py-3 cards">
                <h5 className="d-flex mb-0">
                  <MdPhone className="" />
                  <b>+254 (0) 113 914 306</b>
                </h5>
              </Card>
            </div>
          </div>
          <Card className="p-4 mx-4 shadow text-start form-section ">
            <form ref={form} onSubmit={sendEmail}>
              {" "}
              <h2 className="mb-3 ">CONTACT US</h2>
              <div>
                <FormGroup>
                  <Label for="lastName">Full Name</Label>
                  <Input id="lastName" name="lastName" type="text" required />
                </FormGroup>
              </div>
              <FormGroup>
                <Label for="email"> Email</Label>
                <Input id="email" name="email" type="email" required />
              </FormGroup>
              <FormGroup>
                <Label for="message">Message</Label>
                <Input id="message" name="message" type="textarea" required />
              </FormGroup>
              <div className="text-end m-2">
                <button className="btn btn-primary" type="submit">
                  {preloader === true ? <Spinner size="sm" /> : "Submit"}
                </button>
              </div>
              <p className="mt-3">
                Or Call Us: <a href="tel:+254113 914 306">+254 (0) 113 914 306</a>
              </p>
            </form>
          </Card>
        </div>
      </AnimatedSection>
    </>
  );
};

export default ContactUS;
