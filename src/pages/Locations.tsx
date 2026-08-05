
import limbe from "../assets/images/limbe.jpg";
import doualaAkwa from "../assets/images/douala-akwa.jpg";
import doualaBonaberi from "../assets/images/douala-bonaberi.jpg";
import yaounde from "../assets/images/yaounde.jpg";
import bamenda from "../assets/images/bamenda.jpg";
import "../styles/Locations.css";


function Locations(){

const branches = [

{
name:"Head Office - Limbe",

image:limbe,

description:
"Our head office is located in Limbe, a seaside city at the foot of Mount Cameroon.",

address:
"Manga William Avenue, P.O Box 233 Limbe",

phone:
"+237 33 33 24 70 / +237 33 33 25 00 / +237 33 33 28 07",

email:
"info@samcopaper.net"

},


{
name:"Douala - Bonaberi",

image:doualaBonaberi,

description:
"Located in Cameroon's economic capital with easy access to transportation networks.",

address:
"4 Etage Sodiko, Bonaberi, P.O Box 3668",

phone:
"+237 33 39 12 55",

email:
"contact@samcopaper.net"

},



{
name:"Douala - Akwa",

image:doualaAkwa,

description:
"Our Akwa depot serves customers in the heart of Douala's commercial district.",

address:
"Rue Alfred Saker (Rue Kontchupe), Akwa",

phone:
"+237 33 42 71 37",

email:
"contact@samcopaper.net"

},



{
name:"Yaounde",

image:yaounde,

description:
"Our Yaounde branch serves customers in the capital city of Cameroon.",

address:
"Poste Nlongkak, P.O Box 1467",

phone:
"+237 22 20 94 99",

email:
"info@samcopaper.net"

},




{
name:"Bamenda",

image:bamenda,

description:
"Our Bamenda depot supplies paper products throughout the North West Region.",

address:
"Adjacent Express Union Commercial Avenue, P.O Box 89",

phone:
"+237 33 36 23 54",

email:
"info@samcopaper.net"

}


];


return(

<main className="locationsPage">


{/* HERO */}

<section className="locationHero">

<h1>
Our Locations
</h1>

<p>
Strategically located across Cameroon
</p>

</section>




{/* INTRODUCTION */}


<section className="locationIntro">


<h2>
Serving Cameroon Through Our Branch Network
</h2>


<p>

Samco Paper has branch offices conveniently located in the main
economic centres of Cameroon.

</p>


<p>

Our branches are interconnected by paved roads allowing easy movement
of goods. There is an airport or seaport in or around one of our branch
offices.

</p>



</section>






{/* BRANCH CARDS */}


<section className="branchContainer">


<div className="branchGrid">


{

branches.map((branch,index)=>(


<div 
className="branchCard"
key={index}
>


<img 
src={branch.image}
alt={branch.name}
/>



<div className="branchContent">


<h3>
{branch.name}
</h3>


<p>
{branch.description}
</p>


<h4>
Address
</h4>

<p>
{branch.address}
</p>


<h4>
Contact
</h4>

<p>
{branch.phone}</p>


<p>
{branch.email}
</p>




<button>

View Map

</button>



<div className="mapPlaceholder">

Google Maps Location

</div>



</div>


</div>


))

}


</div>


</section>





{/* DEPOT INFORMATION */}


<section className="depotSection">


<h2>
Our Sales Depots
</h2>


<div className="depotGrid">


<div>
Limbe
</div>


<div>
Douala Akwa
</div>


<div>
Douala Bonaberi
</div>


<div>
Yaounde
</div>


<div>
Bamenda
</div>


</div>



</section>




</main>

);


}


export default Locations;