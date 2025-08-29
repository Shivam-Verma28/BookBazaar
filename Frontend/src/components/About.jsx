import React from 'react';

const AboutUs = () => {
    return (
        <div className="container mx-auto my-12 px-4 py-8 dark:text-white ">
            <h1 className="text-3xl font-bold mb-4 text-center ">About Us</h1>
            <p className="mb-4 text-lg leading-relaxed ">
                Welcome to <span className="font-semibold">BookBazaar</span>, Your ultimate destination for digital books and learning resources. Whether you’re a passionate reader, a student, or simply in search of your next literary journey, BookBazaar has something for everyone. Dive in and discover a world of knowledge and stories—all in one place! 📚✨
            </p>
            <p className="mb-4 text-lg leading-relaxed ">
  Our mission at BookBazaar is to create a rich digital library for every kind of reader. 
  Whether you’re a lifelong book lover, a student searching for study materials, or someone who simply enjoys a great story, 
  you’ll find something here for you. Become part of our reader community to share reviews, join discussions, 
  and discover new perspectives that make reading even more enjoyable.
</p>

            <p className="text-lg leading-relaxed ">
              At <span className="font-semibold">BookBazaar</span>, we’re dedicated to bringing you premium digital books and resources, accessible anytime, anywhere. Join us today and begin your reading adventure!
            </p>
            <div className="contact-info mt-6">
                <h2 className="text-2xl font-semibold mb-2">Contact Information</h2>
                <p className="text-lg ">Phone: <a href="tel:+1234567890" className="text-blue-500">+1 (234) 567-890</a></p>
                <p className="text-lg ">Address: , New Delhi, 1100xx </p>
            </div>
        </div>
    );
};

export default AboutUs;
