import { features } from "../../assets/content";
import { motion } from "motion/react";
export default function Features() {
  return (
    <section className=" bg-primary-1500  ">
      <div className="wrapper flex flex-col  gap-28  max-w-7xl mx-auto sectionPadd">
        <HeadingFeat />
        {/*Smart Organization*/}
        <motion.div
          layout
          className="flex items-center justify-center lg:justify-between flex-wrap lg:flex-nowrap  gap-8 "
        >
          {/* image */}
          <motion.div
            initial={{
              opacity: 0,
              x: -100,
              y: -20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              y: 0,
              transition: { duration: 0.4, ease: "easeIn" },
            }}
            viewport={{ once: true }}
            className="max-w-lg "
          >
            <img
              src={features.SmartOrganization.imageSrc}
              alt={features.SmartOrganization.alt}
              className="object-cover max-h-120 "
            />
          </motion.div>
          {/* content */}
          <div className="flex flex-col gap-8 text-primary-50 max-w-sm">
            <h2 className="text-5xl font-semibold">
              {features.SmartOrganization.heading}
            </h2>
            <p className="text-primary-100 text-xl">
              {features.SmartOrganization.description}
            </p>
          </div>
        </motion.div>
        {/* Contextual Reminders */}
        <div className="flex items-center justify-center lg:justify-between flex-wrap lg:flex-nowrap gap-8 ">
          {/* content */}
          <div className="flex flex-col gap-8 text-primary-50 max-w-md">
            <h2 className="text-5xl font-semibold">
              {features.ContextualReminders.heading}
            </h2>
            <p className="text-primary-100 text-xl">
              {features.ContextualReminders.description}
            </p>
          </div>
          {/* image */}
          <motion.div
            initial={{
              opacity: 0,
              x: 100,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              y: 0,
              transition: { duration: 0.4, ease: "easeIn" },
            }}
            viewport={{ once: true }}
            className="max-w-lg "
          >
            <img
              src={features.ContextualReminders.imageSrc}
              alt={features.SmartOrganization.alt}
              className="object-cover max-h-120  "
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeadingFeat() {
  return (
    <div className="text-3xl md:text-4xl  font-semibold text-primary-50 text-center ">
      <h1>All The Tools You Need to </h1>
      <h1>
        <span className="text-primary-500">Supercharge </span>Your Note Taking
      </h1>
    </div>
  );
}
