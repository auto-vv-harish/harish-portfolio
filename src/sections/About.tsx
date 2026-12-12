const About = () => {
  const joiningDate = new Date("2022-07-04");
  const today = new Date();

  const totalMonths =
    (today.getFullYear() - joiningDate.getFullYear()) * 12 +
    (today.getMonth() - joiningDate.getMonth());

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const experience = `${years} Years ${months} Months`;

  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <h2 className="text-5xl font-bold text-center">
        About Me
      </h2>

    <p className="mt-8 text-center text-gray-400 text-lg">
  I'm Harish Devireddy, an Automotive Embedded Software Test & Automation Engineer
  with {experience} of experience building scalable validation frameworks and
  ensuring compliance across ASPICE SWE.4, SWE.5, and SWE.6. With deep domain
  expertise in Clusters, HUD, Displays, Data Connectivity Units (DCU),
  Amplifiers, Acoustic Sound Design, and Acoustic Vehicle Alerting Systems
  (AVAS), I am passionate about delivering reliable, high-quality automotive
  software systems.
</p>

<p className="mt-6 text-center text-gray-400 text-lg">
  I specialize in CANoe/CAPL test development, Python automation, UDS
  diagnostics over CAN, and end-to-end CI/CT pipelines using Jenkins and JFrog
  Artifactory. By integrating LLM prompting, AI plugins, and GitHub Copilot into
  my daily scripting and root-cause debugging workflows, I have accelerated
  engineering delivery and reduced manual effort by 40–50%.
</p>

<p className="mt-6 text-center text-gray-400 text-lg">
  Beyond hands-on validation, I lead a team of 6 test engineers and bring
  proven global execution experience—including an onsite assignment in South
  Korea—driving complex embedded challenges from manual processes into
  intelligent, automated workflows.
</p>
    </section>
  );
};

export default About;
