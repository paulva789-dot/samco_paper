import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa";

import "../styles/Contact.css";


function Contact(){


const [formData,setFormData]=useState({

name:"",
email:"",
phone:"",
company:"",
message:""

});



const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};



const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  alert("Thank you for contacting Samco Paper. We will respond shortly.");

  setFormData({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
};



return(


<main className="contactPage">



{/* HERO */}


<section className="contactHero">


<h1>
Contact Samco Paper
</h1>


<p>
We are always ready to assist you
</p>


</section>





{/* INTRO */}


<section className="contactIntro">


<h2>
Get In Touch
</h2>


<p>

You are always welcome to contact Samco Paper with your questions.
Have a look at our office locations, give us a call or send us an email.

</p>


</section>






{/* CONTACT AREA */}


<section className="contactContainer">





{/* FORM */}


<div className="contactForm">


<h2>
Send Us A Message
</h2>



<form onSubmit={handleSubmit}>


<input

type="text"

name="name"

placeholder="Your Name"

value={formData.name}

onChange={handleChange}

required

/>




<input

type="email"

name="email"

placeholder="Email Address"

value={formData.email}

onChange={handleChange}

required

/>





<input

type="text"

name="phone"

placeholder="Phone Number"

value={formData.phone}

onChange={handleChange}

/>





<input

type="text"

name="company"

placeholder="Company Name"

value={formData.company}

onChange={handleChange}

/>





<textarea

name="message"

placeholder="Your Message"

rows={6}

value={formData.message}

onChange={handleChange}

required

/>





<button type="submit">

Send Message

</button>


</form>



</div>







{/* OFFICE DETAILS */}



<div className="officeDetails">


<h2>
Our Offices
</h2>




<div className="officeCard">


<h3>
Head Office - Limbe
</h3>


<p>
Manga William Avenue
<br/>
P.O Box 233 Limbe
</p>


<p>
Tel:
<br/>
+237 33 33 24 70
<br/>
+237 33 33 25 00
<br/>
+237 33 33 28 07
</p>


<p>
Fax:
<br/>
+237 33 33 28 07
</p>


<p>
Email:
<br/>
info@samcopaper.net
<br/>
contact@samcopaper.net
</p>


</div>







<div className="officeCard">


<h3>
Douala
</h3>


<p>
4 Etage Sodiko, Bonaberi
<br/>
P.O Box 3668
</p>


<p>
Tel/Fax:
<br/>
+237 33 39 12 55
</p>


<p>
Rue Alfred Saker (Rue Kontchupe)
<br/>
Akwa
</p>


<p>
Tel:
<br/>
+237 33 42 71 37
</p>


</div>








<div className="officeCard">


<h3>
Yaounde
</h3>


<p>
Poste Nlongkak
<br/>
P.O Box 1467
</p>


<p>

Tel:
<br/>
+237 22 20 94 99

</p>


</div>








<div className="officeCard">


<h3>
Bamenda
</h3>


<p>

Adjacent Express Union
Commercial Avenue

</p>


<p>

P.O Box 89

</p>


<p>

Tel:
<br/>
+237 33 36 23 54

</p>


</div>




</div>


</section>








{/* SOCIAL MEDIA */}



<section className="socialSection">


<h2>
Connect With Us
</h2>



<div className="socialIcons">


<a>
<FaFacebook/>
</a>


<a>
<FaLinkedin/>
</a>



<a>
<FaTwitter/>
</a>



<a>
<FaInstagram/>
</a>



<a>
<FaWhatsapp/>
</a>



</div>


</section>







{/* NEWSLETTER */}


<section className="newsletter">


<h2>
Subscribe To Our Newsletter
</h2>


<p>
Receive updates about new products and company information.
</p>


<div>


<input 
type="email"
placeholder="Enter your email"
/>


<button>
Subscribe
</button>


</div>


</section>






</main>


);


}


export default Contact;