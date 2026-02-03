export default function Contact() {
  const werkervaring = [
    {
      title: "Stage frontend developer",
      image: "/prompto.jpg",
      description:
        "Praktijkervaring opgedaan bij Prompto met React en TypeScript, waarbij ik verantwoordelijk was voor het oplossen van bugs en het ontwikkelen van nieuwe functionaliteiten. Mijn stage-logboek is beschikbaar om te downloaden voor extra inzicht.",
      website: "https://prompto.com/",
      logboek: "/Tiago_Belmonte_Stage_Logboek.pdf",
    },
    {
      title: "Fabrieksmedewerker",
      image: "/vulkoprin.jpg",
      description:
        "Drie jaar praktijkervaring opgedaan bij Vulkoprin in Tielt als machineoperator en pistoolspuiter. Taken omvatten het spuiten van wielen voor uiteenlopende klanten, het bedienen van CNC-machines, kwaliteitscontrole en polyvalente ondersteuning zoals stockbeheer en digitale registraties in Phronesys.",
      website: "https://vulkoprin.be/nl/",
    },
    {
      title: "Stage + vakantiejob helpdesk medewerker",
      image: "/sintandries.jpg",
      description:
        "Ervaring opgedaan op de IT-helpdesk van het Sint-Andriesziekenhuis, eerst via een stage en nadien gedurende vijf weken. Verantwoordelijk voor technische ondersteuning, ticketbeheer en het ondersteunen van zorgpersoneel bij IT-problemen.",
      website: "https://www.sintandriestielt.be/",
    },
  ];
  return (
    <section
      id="contact"
      className="py-12 px-6 bg-gradient-to-b from-blue-500 to-blue-200"
    >
      <h3 className="font-title text-white text-4xl font-bold text-center mb-10">
        Werkervaring
      </h3>
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {werkervaring.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow hover:shadow-lg transition p-6"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover rounded-t-lg mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
            <p className="text-gray-600 mb-4">{item.description}</p>
            <a
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Website
            </a>
            <br />
            {item.logboek && (
              <a
                href="/Logblad_Stage.xlsx"
                download
                className="text-blue-600 hover:underline"
              >
                Logblad Stage
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
