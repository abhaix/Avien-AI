import { Agency } from "@/sections";
import Head from "next/head";

const AboutPage = () => {
  return (
    <>
      <Head>
        <title>About Us - AvienAI</title>
        <meta
          name="description"
          content="Learn about Avien AI, our founding architects, and book a direct 30-minute consultation with our co-founders."
        />
      </Head>
      <Agency />
    </>
  );
};

export default AboutPage;
