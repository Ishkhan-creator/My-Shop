import { useState } from "react";
import axios from "axios";

import {
    MainDiv,
    Hero,
    Title,
    Container,
    Form,
    Input,
    Label,
    TextArea,
    Button,
    InfoBox,
    InfoItem,
} from "./styled";

export const Contact = () => {

    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    // ================= HANDLE INPUT =================
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // ================= SEND MESSAGE =================
    const handleSubmit = async () => {
        try {
            setLoading(true);

            const res = await axios.post(
                "http://localhost:3001/contact/send",
                form
            );

            alert(res.data.message || "Message sent!");

            // reset form
            setForm({
                name: "",
                email: "",
                message: "",
            });

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert("Error sending message");
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainDiv>

            {/* HERO */}
            <Hero>
                <Title>Contact Us</Title>
                <p>We are here to help you anytime 🚀</p>
            </Hero>

            {/* CONTENT */}
            <Container>

                {/* FORM */}
                <Form>
                    <div>
                        <Label>Name</Label>
                        <Input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                        />
                    </div>

                    <div>
                        <Label>Email</Label>
                        <Input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <Label>Message</Label>
                        <TextArea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Write your message..."
                        />
                    </div>

                    <Button onClick={handleSubmit} disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                    </Button>
                </Form>

                {/* INFO */}
                <InfoBox>

                    <InfoItem>
                        <h3>Email</h3>
                        <p>myshop12@gmail.com</p>
                    </InfoItem>

                    <InfoItem>
                        <h3>Phone</h3>
                        <p>+374 98 638 036</p>
                    </InfoItem>

                    <InfoItem>
                        <h3>Location</h3>
                        <p>Armavir, Armenia</p>
                    </InfoItem>

                </InfoBox>

            </Container>

        </MainDiv>
    );
};