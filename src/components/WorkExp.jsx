import React from "react";

const WorkExp = () => {
  return (
    <section className="section" id="workExp">
      <div className="px-3 mx-auto lg:px-8 xl:max-w-6xl">
        <div className="headline-2">My Work Experience</div>
        <div className="bg-zinc-800/50 p-5 rounded-2xl md:p-12 flex mb-5 mt-6 flex-col md:flex-row">
          <div className="w-full">
            <div className="text-zinc-50 font-semibold text-3xl pb-2">
              DSA Intern - Crio.Do
            </div>
            <div className="text-zinc-400">Jan 2026 - Present</div>
            <div className="text-zinc-400">
              <ul className="list-disc ml-5">
                <li>Authored 50+ ML modules end to end (problem statements, test cases, stubs, solutions), used by 1,000+ learners with an average rating of 4.5/5.</li>
                <li>Built Power BI and Jupyter Notebook modules for live interactive dashboards, achieving an 83% completion rate and cutting learner setup time by 40%.</li>
                <li>Resolved 400+ student tickets on DSA, SQL, Jupyter and MERN with under 3 hr average response time, and fed recurring doubts back into content fixes that reduced repeat tickets by 60%.</li>
              </ul>
            </div>
          </div>
          <div className="pl-4">
            <img
              src="/images/crio.jpg"
              alt="Crio.Do"
              className="w-60 h-40 rounded-2xl hidden md:block"
            />
          </div>
        </div>
        <div className="bg-zinc-800/50 p-5 rounded-2xl md:p-12 flex mb-5 mt-6 flex-col md:flex-row">
          <div className="w-full">
            <div className="text-zinc-50 font-semibold text-3xl pb-2">
              Software Intern - Faralpha Technologies
            </div>
            <div className="text-zinc-400">June 2025 - August 2025</div>
            <div className="text-zinc-400">
              <ul className="list-disc ml-5">
                <li>Owned a multi-tenant WordPress hosting platform scaled to 100,000+ users, replacing manual ops with an event-driven provisioning pipeline (FastAPI, RabbitMQ, Argo Events, Argo Workflows) that automates the full tenant lifecycle.</li>
                <li>Led end-to-end deployment of a React + Django Vision-AI app on AWS (EC2, Elastic Beanstalk, S3, RDS, CloudFront), serving 500+ users with 99% uptime.</li>
                <li>Automated CI/CD with GitHub Actions (Node.js API on a VM) and GCP Cloud Build (React + Flask), cutting deployment time by 80%.</li>
                <li>Migrated the authentication of a FastAPI application from Auth0 to Supabase Auth.</li>
              </ul>
            </div>
          </div>
          <div className="pl-4">
            <img
              src="/images/companyLogo.jpeg"
              alt="Faralpha Technologies"
              className="w-60 h-40 rounded-2xl hidden md:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExp;
