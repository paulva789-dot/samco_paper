import { 
    FaFacebook,
    FaLinkedin,
    FaTwitter,
    FaInstagram,
    FaWhatsapp
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import "../styles/Footer.css";



function Footer(){

return(

<footer className="footer">


<div className="footerContainer">



{/* COMPANY */}

<div className="footerColumn">

<h2>
SAMCO PAPER
</h2>


<p>

Cameroon's trusted paper merchant providing quality
paper products since 1992.

</p>


<div className="footerSocial">


<a className="card-hover">
<FaFacebook/>
</a>


<a className="card-hover">
<FaLinkedin/>
</a>


<a className="card-hover">
<FaTwitter/>
</a>


<a className="card-hover">
<FaInstagram/>
</a>


<a className="card-hover">
<FaWhatsapp/>
</a>


</div>


</div>





{/* QUICK LINKS */}


<div className="footerColumn">

<h3>
Quick Links
</h3>


<ul>

<li>
<NavLink to="/">
Home
</NavLink>
</li>


<li>
<NavLink to="/about">
About
</NavLink>
</li>


<li>
<NavLink to="/locations">
Locations
</NavLink>
</li>


<li>
<NavLink to="/products">
Products
</NavLink>
</li>


<li>
<NavLink to="/contact">
Contact
</NavLink>
</li>


</ul>


</div>







{/* PRODUCTS */}


<div className="footerColumn">


<h3>
Products
</h3>


<ul>

<li>
Bond Paper
</li>

<li>
Newsprint Paper
</li>

<li>
Cardboards
</li>

<li>
Photocopy Paper
</li>

<li>
Exercise Books
</li>


</ul>


</div>







{/* CONTACT */}


<div className="footerColumn">


<h3>
Contact
</h3>


<p>

Head Office:
<br/>
Manga William Avenue
<br/>
Limbe, Cameroon

</p>


<p>

Tel:
<br/>
+237 33 33 24 70

</p>


<p>

Email:
<br/>
info@samcopaper.net

</p>


</div>



</div>





<div className="footerBottom">


<p>

Copyright © 2026 Samco Paper Company Limited.
All rights reserved.

</p>


</div>




</footer>


);


}


export default Footer;