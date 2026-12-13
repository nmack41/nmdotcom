<template>
  <div class="p-6 md:p-10 max-w-5xl mx-auto">
    <!-- Hero -->
    <div
      class="flex flex-col items-start text-left md:flex-row border-b border-gray-200 pb-8 mb-10"
    >
      <div class="md:w-1/3">
        <img
          class="w-full max-w-md h-auto"
          src="assets/Nick_circle_2.png"
          alt="profile-pic"
        />
      </div>
      <div class="mt-6 md:mt-0 md:w-2/3 md:pl-10">
        <h1 class="font-bold text-4xl mb-4">Nick Mackowski</h1>
        <p class="text-gray-700 leading-relaxed">{{ summary }}</p>
        <div class="text-gray-700 mt-4">
          <Social />
        </div>
      </div>
    </div>

    <section class="mb-10">
      <h2 class="section-heading">Skills</h2>
      <div class="flex flex-wrap gap-2 mt-4">
        <span
          v-for="(skill, index) in skills"
          :key="index"
          class="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800"
          >{{ skill }}</span
        >
      </div>
    </section>

    <section class="mb-10">
      <h2 class="section-heading">Certifications</h2>
      <ul class="list-disc list-inside mt-4 space-y-1 text-gray-700">
        <li v-for="(cert, index) in certs" :key="index">{{ cert }}</li>
      </ul>
      <p class="mt-3 text-sm italic text-gray-500">
        Some certs have lapsed due to priority shifts.
      </p>
    </section>

    <section class="mb-10">
      <h2 class="section-heading">Experience</h2>
      <div class="space-y-6 mt-4">
        <div
          v-for="(employer, index) in exp"
          :key="index"
          class="border border-gray-200 rounded-lg p-5"
        >
          <div
            class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-3"
          >
            <h3 class="font-bold text-lg">{{ employer.company }}</h3>
            <p class="text-sm text-gray-500">{{ employer.location }}</p>
          </div>
          <div
            v-for="(role, roleIndex) in employer.roles"
            :key="roleIndex"
            class="mt-4 first:mt-0"
          >
            <div
              class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between"
            >
              <p class="font-semibold italic">{{ role.title }}</p>
              <p class="text-sm text-gray-500 whitespace-nowrap sm:ml-4">
                {{ role.dates }}
              </p>
            </div>
            <ul class="list-disc list-inside mt-2 space-y-1 text-gray-700">
              <li v-for="(bullet, bulletIndex) in role.bullets" :key="bulletIndex">
                {{ bullet }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-10">
      <h2 class="section-heading">Publications</h2>
      <div v-for="(publish, index) in pub" :key="index">
        <p class="mt-3">
          <a
            class="text-black hover:text-green-700"
            :href="publink[index]"
            target="_blank"
            >{{ publish }}</a
          >
        </p>
      </div>
    </section>

    <section class="mb-10">
      <h2 class="section-heading">Abstracts</h2>
      <div v-for="(abs, index) in abstract" :key="index">
        <p class="mt-3">
          <a
            class="text-black hover:text-green-700"
            :href="abstractlink[index]"
            >{{ abs }}</a
          >
        </p>
      </div>
    </section>

    <section class="mb-10">
      <h2 class="section-heading">Awards</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div class="flex flex-col items-center">
          <img
            class="w-full max-w-md h-auto"
            src="assets/top_100_badge_2024.png"
            alt="top_100_badge"
          />
          <p class="mt-2 text-center">Top 100 Analytics Professional 2024</p>
        </div>
        <div class="flex flex-col items-center">
          <img
            class="w-full max-w-md h-auto"
            src="assets/dayton_startup_weekend_2025/dry_guy.jpeg"
            alt="top_100_badge"
          />
          <p class="mt-2 text-center">
            Dayton Startup Weekend 2025 - 1st Place: Dry Guy - The plant health
            monitor that also was the Crowd Favorite.
          </p>
        </div>
      </div>
    </section>

    <section>
      <h2 class="section-heading">Education</h2>
      <div v-for="(edu, index) in school" :key="index">
        <p class="mt-3">{{ edu }}</p>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      summary:
        "I have 6+ years delivering data analysis, ETL, and data visualization across federal programs. SQL, Python, R, Tableau, Power BI, Databricks, database administration. Additionally, I am self-driven with personal projects utilizing Google Cloud Platform (GCP), Azure, various Python frameworks, JavaScript and associated frameworks, and am part of a local coding meetup.",
      skills: [
        "SQL",
        "Python",
        "R",
        "Tableau",
        "Power BI",
        "Power Query",
        "Databricks",
        "Excel",
      ],
      certs: [
        "CompTIA Security+ (Lapsed)",
        "ScrumAlliance Certified Scrum Master (Lapsed)",
        "Microsoft Certified: Azure Administrator Associate",
        "Certified Strength and Conditioning Specialist (CSCS) – National Strength & Conditioning Association (NSCA)",
      ],
      pub: [
        "Merrigan, J., Strang, A., Eckerle, J., Mackowski, N., Hierholzer, K., Ray, N., Smith, R., Hagen, J. and Briggs, R., 2024. Countermovement jump force-time curve analyses: reliability and comparability across force plate systems. The Journal of Strength & Conditioning Research, 38(1), pp.30-37.",
        "Merrigan, J., Stute, N., Eckerle, J., Mackowski, N., Walters, J., O’Connor, M., Barrett, K., Robert, R., Strang, A. and Hagen, J., 2022. Reliability and Validity of Contemporary Bioelectrical Impedance Analysis Devices for Body Composition Assessment. Journal of Exercise and Nutrition, 5(4).",
        "Hierholzer K., Briggs R., Tolston M., Mackowski N., Eckerle J., O’Connor M., Barrett K., Smith R., Strang A., Heart Rate Variability: A Longitudinal Comparison of Commercial Devices for Individual and Group Stress-Response, Advances in Applied Physiology. Volume 7, Issue 2, December 2022, pp. 26-33. doi: 10.11648/j.aap.20220702.12",
        "Stute NL, Szeghy RE, Mackowski NS. All is fair in menstruation, POTS and… war? J Physiol. 2022 Aug 1. doi: 10.1113/JP283297. Epub ahead of print. PMID: 35913261.",
        "Hierholzer, K., Briggs, R., Tolston, M., Mackowski, N., O’Connor, M., Barrett, K., Smith, R., Eckerle, J. and Strang, A., 2022. Heart Rate Variability Metrics from Commercial Devices Predicts Strength and Cardiovascular Performance in a Military Cohort. American Journal of Sports Science, 10(1), pp.14-23.",
        "Strang, A.J., Smith, R., Hierholzer, K., Moore, B., Crews, R. and Mackowski, N., 2021. Effects of an AMINO-ACID Gel (AQUAGARD (registered trademark)) on Hydration and Performance Parameters During Prolonged Aerobic Exercise. Oak Ridge Institute for Science and Education.",
        "Devine, K.A., Viola, A., Levonyan‐Radloff, K., Mackowski, N., Bozzini, B., Chandler, A., Xu, B., Ohman‐Strickland, P., Mayans, S., Farrar‐Anton, A. and Sahler, O.J.Z., 2020. Feasibility of FitSurvivor: A technology‐enhanced group‐based fitness intervention for adolescent and young adult survivors of childhood cancer. Pediatric Blood & Cancer, 67(9), p.e28530.",
        "Harshman, S.W., Strayer, K.E., Davidson, C.N., Pitsch, R.L., Narayanan, L., Scott, A.M., Schaeublin, N.M., Wiens, T.L., Phelps, M.S., O’Connor, M.L. and Mackowski, N.S., 2021. Rate normalization for sweat metabolomics biomarker discovery. Talanta, 223, p.121797.",
        "Harshman, S.W., Browder, A.B., Davidson, C.N., Pitsch, R.L., Strayer, K.E., Schaeublin, N.M., Phelps, M.S., O’Connor, M.L., Mackowski, N.S., Barrett, K.N. and Eckerle, J.J., 2021. The impact of nutritional supplementation on sweat metabolomic content: a proof-of-concept study. Frontiers in Chemistry, 9, p.255.",
      ],
      publink: [
        "https://journals.lww.com/nsca-jscr/abstract/2024/01000/countermovement_jump_force_time_curve_analyses_.4.aspx",
        "https://www.journalofexerciseandnutrition.com/index.php/JEN/article/view/133",
        "https://www.sciencepublishinggroup.com/journal/paperinfo?journalid=387&doi=10.11648/j.aap.20220702.12",
        "https://physoc.onlinelibrary.wiley.com/doi/10.1113/JP283297",
        "https://www.sciencepublishinggroup.com/journal/paperinfo?journalid=155&doi=10.11648/j.ajss.20221001.13",
        "https://apps.dtic.mil/sti/citations/AD1146017",
        "https://onlinelibrary.wiley.com/doi/10.1002/pbc.28530",
        "https://www.sciencedirect.com/science/article/pii/S0039914020310882?via%3Dihub",
        "https://www.frontiersin.org/articles/10.3389/fchem.2021.659583/full",
      ],
      abstract: [
        "Tok, O., Pellegrino, J., Walker, A., Sanders, D., McFadden, B., Rabideau, M., Conway, S., Ordway, C., Bello, M., Hofacker, M., Mackowski, N., Poyssick, A., Capone, E., Monaco, R., Fragala, M., & Arent, S. (2016). In-season changes in plasma amino acid levels in division I NCAA female athletes. Journal of the International Society of Sports Nutrition, 13, P25.",
        "Walker, A., Conway, S., Hofacker, M., Rabideau, M., McFadden, B., Mackowski, N., Pellegrino, J., Ordway, C., Bello, M., Tok, O., Sanders, D., & Arent, S. (2016). Changes in markers of recovery, readiness, and nutritional status in DI female soccer placers over the first half of the competitive season. Medicine & Science in Sport Exercise, 48, P.S265. ",
        "Hofacker, M., Walker, A., McFadden, B., Rabideau, M., Conway, S., Sanders, D., Mackowski, N., & Arent, S. (2016) Practice vs. competition work rates in collegiate soccer players: do they practice like they play?. Medicine & Science in Sport Exercise, 48, P.S793.",
        "McFadden, B., Walker, A., Hofacker, M., Rabideau, M., Poyssick, A., Conway, S., Pellegrino, J., Mackowski, N., Ordway, C., & Arent, S. (2016). Monitoring the effect of a yearlong training program on power, ventilatory threshold, body composition, and aerobic capacity of division I male college soccer players. Medicine & Science in Sport Exercise, 48, P.S792",
        "Pellegrino, J., Walker, A., Conway, S., Hofacker, M., Rabideau, M., McFadden, B., Mackowski, N., Ordway, C., Bello, M., Tok, O., Sanders, D., & Arent, S. (2016). Biomarker changes in collegiate female power-endurance athletes: the role of fitness as a predictor. Medicine & Science in Sport Exercise, Vol. 48 No. 5, 2016. P.S265",
      ],
      abstractlink: [
        "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5025820/",
        "https://journals.lww.com/acsm-msse/Fulltext/2016/05001/Changes_In_Markers_Of_Recovery,_Readiness,_And.790.aspx",
        "https://journals.lww.com/acsm-msse/Fulltext/2016/05001/Practice_vs_Competition_Work_Rates_in_Collegiate.2373.aspx",
        "https://journals.lww.com/acsm-msse/Fulltext/2016/05001/Monitoring_Of_A_Yearlong_Training_Program_On.2372.aspx",
        "https://journals.lww.com/acsm-msse/Fulltext/2016/05001/Biomarkers_Changes_In_Collegiate_Female.792.aspx",
      ],
      thesis: [
        "Fit survivor: a multi-component health intervention for adolescent and young adult childhood cancer survivors",
      ],
      exp: [
              {
          company: "Riverside Research",
          location: "Wright-Patterson AFB, OH",
          roles: [
            {
              title: "Project Manager",
              dates: "09/2026 – Current",
              bullets: [
                "Strategic support across Planning, Programming, Budgeting, and Execution",
                "Oversee the development and maintenance of resource requirement processes, tools, and documentation, ensuring alignment with strategic goals and effective resource allocation."
              ],
            }
          ],
        },
        {
          company: "LMI Consulting",
          location: "Remote",
          roles: [
            {
              title:
                "Sr. Analyst, Human Capital Data Analyst / People Data Analyst for NASA",
              dates: "02/2024 – 09/2026",
              bullets: [
                "Work with Executive Services, HR groups to gather project requirements and then assist with data visualization, dashboarding, reporting, and automation",
                "Build and maintain data pipelines across SQL, R, Python, Tableau, and Power BI (DAX / Power Query) for extraction, transformation, and visualization of multi-source datasets",
                "Develop and maintain data dictionaries and process documentation",
                "Perform attrition analysis for Executive Services",
                "Assist in the development of Quarto and R Shiny internal products including a knowledge base and project management system",
              ],
            },
            {
              title: "Sr. Analyst, Data Engineering for DoD",
              dates: "08/2022 – 02/2024",
              bullets: [
                "Administered enterprise ETL and data-integration feeds (Informatica PowerCenter) across Teradata and Oracle databases, authoring complex SQL to extract, reconcile, and maintain integrity across multiple data sources",
                "Diagnosed and resolved ETL failures through log analysis, improving pipeline reliability and reporting accuracy",
              ],
            },
          ],
        },
        {
          company:
            "InfoSciTex, Inc. (DoD Contractor), for Air Force Research Labs",
          location: "Wright-Patterson AFB, OH",
          roles: [
            {
              title: "Data Analyst and Associate Researcher for STRONG Lab",
              dates: "Scientist II 6/2021 – 8/2022; Scientist I 6/2019 – 6/2021",
              bullets: [
                "Served as data analyst for human performance staff embedded in Special Forces units, supporting Smartabase, a data management system",
                "Provided onboarding for new hires (Athletic Trainers, Physical Therapists, Dietitians, Psychologists)",
                "Developed new data visualizations and forms for existing staff",
                "Provided analytical support",
                "Collaborated with human performance staff in research design, logistical plans for performance enhancement, facility use, experimental data collection, and manpower utilization",
                "Gathered and interpreted data in analytics reports",
                "Served as liaison between research staff and data scientists",
              ],
            },
          ],
        },
        {
          company: "ORISE (DoD Fellow), for Air Force Research Labs",
          location: "Wright-Patterson AFB, OH",
          roles: [
            {
              title: "Associate Researcher and Sport Scientist for STRONG Lab",
              dates: "2/2018 – 6/2019",
              bullets: [
                "Administered tests to identify physical performance status and deficits in Airmen",
                "Assisted researchers in study design and data collection",
                "Managed Smartabase, an athlete management system, for research purposes",
              ],
            },
          ],
        },
      ],
      school: [
        "M.S. in Kinesiology and Applied Physiology, Rutgers University",
        "B.S. in Exercise Science, Applied Kinesiology, Rutgers University",
      ],
    };
  },
};
</script>

<style scoped>
.section-heading {
  @apply text-2xl font-bold text-gray-900 pb-2 border-b border-gray-200;
}
</style>
