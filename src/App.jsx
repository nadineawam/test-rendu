import React from 'react';
import './App.css';
import Card from './components/Card.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Championnes et Champions Tunisiens
      </h2>

      <div className="container">
        <div className="row row-cols-1 row-cols-md-3 g-4">

          <Card
            nom="Ons Jabeur"
            imageSrc="/OIP.jpg"
            qualif="Joueuse de tennis professionnelle, finaliste à Wimbledon et US Open"
            age={29}
            isActif={true}
          />

          <Card
            nom="Mohamed Khalil Jendoubi"
            imageSrc="/2.jpg"
            qualif="Taekwondoïste, médaillé olympique à Tokyo 2020"
            age={22}
            isActif={true}
          />

          <Card
            nom="Ines Boubakri"
            imageSrc="/3.jpg"
            qualif="Escrimeuse, médaillée de bronze aux JO de Rio 2016"
            age={35}
            isActif={true}
          />

          <Card
            nom="Ahmed Ayoub Hafnaoui"
            imageSrc="/4.jpg"
            qualif="Nageur, champion olympique du 400m nage libre à Tokyo 2020"
            age={22}
            isActif={true}
          />

          <Card
            nom="Habiba Ghribi"
            imageSrc="/5.jpg"
            qualif="Athlète spécialisée dans le 3000 m steeple, médaillée d'or aux JO de Londres 2012"
            age={40}
            isActif={false}
          />

          <Card
            nom="Oussama Mellouli"
            imageSrc="/6.jpg"
            qualif="Nageur, double médaillé olympique en 1500m nage libre et 10 km marathon"
            age={40}
            isActif={false}
          />

        </div>
      </div>
    </>
  );
}

export default App;
