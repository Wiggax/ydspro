const { Book } = require('../../models');

const academicBooks = [
    {
        title: "Climate Change and Global Sustainability",
        author: "Dr. Sarah Mitchell",
        category: "Environmental Science",
        totalPages: 45,
        content: `Climate change represents one of the most pressing challenges facing humanity in the twenty-first century. The scientific consensus is clear: human activities, particularly the burning of fossil fuels and deforestation, have led to unprecedented increases in atmospheric carbon dioxide levels. These changes are driving global temperature rises, melting polar ice caps, and causing more frequent extreme weather events.

The impacts of climate change are far-reaching and multifaceted. Rising sea levels threaten coastal communities worldwide, while changing precipitation patterns affect agriculture and water resources. Ecosystems are under stress as species struggle to adapt to rapidly changing conditions. The economic costs are staggering, with billions of dollars in damages from climate-related disasters each year.

However, there is hope. Renewable energy technologies have advanced dramatically, making solar and wind power increasingly cost-competitive with fossil fuels. International cooperation, exemplified by agreements like the Paris Climate Accord, demonstrates a growing commitment to addressing this global challenge. Individual actions, from reducing energy consumption to supporting sustainable businesses, also play a crucial role.

The transition to a sustainable future requires systemic changes across all sectors of society. Governments must implement policies that incentivize clean energy and penalize pollution. Businesses need to adopt circular economy principles, minimizing waste and maximizing resource efficiency. Educational institutions have a responsibility to prepare future generations with the knowledge and skills needed to tackle environmental challenges.

Ultimately, addressing climate change is not just an environmental imperative but a moral obligation to future generations. The decisions we make today will determine the world our children and grandchildren inherit. By embracing innovation, fostering collaboration, and maintaining hope, we can build a more sustainable and equitable future for all.`
    },
    {
        title: "Artificial Intelligence and Society",
        author: "Prof. James Chen",
        category: "Technology",
        totalPages: 52,
        content: `Artificial intelligence has evolved from a theoretical concept to a transformative force reshaping every aspect of modern life. Machine learning algorithms now power everything from smartphone assistants to autonomous vehicles, demonstrating capabilities that were once the realm of science fiction. The rapid advancement of AI technologies raises profound questions about the future of work, privacy, and human agency.

The economic implications of AI are substantial and complex. While automation promises increased productivity and efficiency, it also threatens to displace millions of workers in traditional industries. The challenge lies in managing this transition equitably, ensuring that the benefits of AI are broadly shared rather than concentrated among a technological elite. Retraining programs and educational reforms will be essential to prepare workers for an AI-driven economy.

Privacy concerns have intensified as AI systems become more sophisticated at collecting and analyzing personal data. Facial recognition technology, predictive analytics, and personalized advertising raise questions about surveillance and individual autonomy. Regulatory frameworks struggle to keep pace with technological innovation, creating a gap between what is technically possible and what is ethically acceptable.

Despite these challenges, AI offers tremendous potential for addressing global problems. In healthcare, machine learning algorithms can detect diseases earlier and more accurately than human physicians. Climate scientists use AI to model complex environmental systems and predict future changes. Researchers are developing AI tools to accelerate drug discovery and combat antibiotic resistance.

The key to harnessing AI's potential while mitigating its risks lies in thoughtful governance and ethical design. Developers must prioritize transparency, fairness, and accountability in AI systems. Policymakers need to create regulations that protect individual rights without stifling innovation. Society as a whole must engage in ongoing dialogue about the values we want AI to embody and the future we want to create.`
    },
    {
        title: "The Psychology of Decision Making",
        author: "Dr. Emily Rodriguez",
        category: "Psychology",
        totalPages: 38,
        content: `Human decision-making is a complex interplay of cognitive processes, emotions, and social influences. Traditional economic models assumed that people make rational choices based on careful analysis of available information. However, decades of psychological research have revealed that our decisions are often guided by mental shortcuts, biases, and unconscious factors that deviate from pure rationality.

Cognitive biases systematically influence how we perceive information and make choices. Confirmation bias leads us to seek evidence that supports our existing beliefs while ignoring contradictory data. The availability heuristic causes us to overestimate the likelihood of events that are easily recalled, such as dramatic news stories. Anchoring effects show how initial information disproportionately influences subsequent judgments, even when that information is irrelevant.

Emotions play a crucial role in decision-making, often in ways we don't consciously recognize. Fear can lead to overly conservative choices, while excessive optimism may result in risky behavior. The affect heuristic demonstrates how our emotional responses to options can override logical analysis. Understanding the emotional dimensions of decision-making is essential for both personal growth and professional effectiveness.

Social context profoundly shapes our choices. We are influenced by social norms, peer pressure, and cultural values, often without awareness. The phenomenon of groupthink shows how the desire for harmony in a group can suppress critical thinking and lead to poor decisions. Authority figures and expert opinions carry disproportionate weight, sometimes leading us to defer judgment inappropriately.

Improving decision-making requires awareness of these psychological factors and deliberate strategies to counteract biases. Techniques such as considering alternative perspectives, seeking diverse opinions, and using structured decision-making frameworks can enhance judgment quality. By understanding the psychology of decision-making, we can make more informed choices and design better systems for collective decision-making in organizations and society.`
    },
    {
        title: "Modern Economic Theory",
        author: "Prof. Michael Thompson",
        category: "Economics",
        totalPages: 48,
        content: `Economic theory has undergone significant evolution over the past century, moving from classical models to increasingly sophisticated frameworks that account for market imperfections, behavioral factors, and institutional contexts. Contemporary economics recognizes that markets do not always operate efficiently and that government intervention may be necessary to correct failures and promote social welfare.

Microeconomic theory examines how individuals and firms make decisions about resource allocation. Supply and demand curves illustrate how prices emerge from the interaction of buyers and sellers in competitive markets. However, real-world markets often deviate from the idealized conditions of perfect competition. Monopolies, oligopolies, and monopolistic competition create market power that can lead to inefficient outcomes and require regulatory oversight.

Macroeconomic theory focuses on aggregate economic phenomena such as inflation, unemployment, and economic growth. Keynesian economics emphasized the role of government spending in stabilizing the economy during recessions, while monetarist approaches highlighted the importance of controlling money supply. Modern macroeconomics attempts to integrate these perspectives, recognizing that both fiscal and monetary policies have important roles to play.

Behavioral economics has challenged traditional assumptions about rational decision-making, incorporating insights from psychology to explain phenomena such as loss aversion, present bias, and bounded rationality. These insights have important implications for policy design, suggesting that subtle changes in how choices are presented can significantly influence behavior without restricting freedom of choice.

Global economic integration has created new opportunities and challenges. International trade allows countries to specialize in areas of comparative advantage, increasing overall efficiency and prosperity. However, globalization also creates winners and losers, raising questions about inequality and the distribution of economic gains. Understanding these dynamics is essential for developing policies that promote inclusive growth and sustainable development in an interconnected world.`
    },
    {
        title: "Molecular Biology and Genetics",
        author: "Dr. Lisa Wang",
        category: "Biology",
        totalPages: 55,
        content: `Molecular biology has revolutionized our understanding of life at its most fundamental level. The discovery of DNA's structure in 1953 opened the door to decades of research that have revealed the intricate mechanisms by which genetic information is stored, replicated, and expressed. Today, we can read and even edit genomes with unprecedented precision, raising both exciting possibilities and ethical concerns.

The central dogma of molecular biology describes the flow of genetic information from DNA to RNA to proteins. DNA serves as the stable repository of genetic information, while RNA acts as an intermediary messenger that carries instructions from the nucleus to the cytoplasm. Ribosomes translate these RNA messages into proteins, the molecular machines that perform most cellular functions.

Gene regulation is a complex process that determines when and where specific genes are expressed. Transcription factors bind to regulatory regions of DNA, controlling whether genes are turned on or off. Epigenetic modifications, such as DNA methylation and histone acetylation, provide additional layers of control without changing the underlying DNA sequence. These mechanisms allow cells with identical genomes to differentiate into diverse cell types with specialized functions.

Advances in genetic engineering have enabled scientists to manipulate genomes with increasing precision. CRISPR-Cas9 technology allows targeted editing of specific DNA sequences, opening possibilities for treating genetic diseases, improving crop yields, and even resurrecting extinct species. However, these capabilities also raise profound ethical questions about the limits of human intervention in natural processes and the potential for unintended consequences.

Understanding molecular biology is essential for addressing many contemporary challenges. In medicine, genetic insights are enabling personalized treatments tailored to individual patients' genetic profiles. In agriculture, genetic modification can create crops that are more nutritious, resistant to pests, and adapted to changing climates. As our knowledge continues to expand, the responsible application of molecular biology will be crucial for improving human welfare while respecting ethical boundaries.`
    },
    {
        title: "Urban Planning and Development",
        author: "Prof. David Martinez",
        category: "Urban Studies",
        totalPages: 42,
        content: `Urban planning shapes the physical and social fabric of cities, influencing how people live, work, and interact. As the world becomes increasingly urbanized, with more than half of humanity now living in cities, the importance of thoughtful urban design has never been greater. Effective planning can create vibrant, sustainable communities, while poor planning leads to congestion, pollution, and social fragmentation.

The principles of sustainable urban development emphasize compact, mixed-use neighborhoods that reduce dependence on automobiles. Transit-oriented development concentrates housing and commercial activities near public transportation hubs, making it easier for residents to access jobs, services, and amenities without driving. Green spaces and pedestrian-friendly streetscapes enhance quality of life and promote physical activity.

Housing affordability is a critical challenge in many cities worldwide. As demand for urban living increases, housing prices have soared, pushing low and middle-income residents to distant suburbs or inadequate housing. Inclusionary zoning policies, which require developers to include affordable units in new projects, represent one approach to maintaining economic diversity. Public housing and rent subsidies provide additional tools for ensuring that cities remain accessible to people of all income levels.

Infrastructure planning must anticipate future needs while addressing current deficiencies. Transportation systems, water and sewage networks, and energy grids require massive investments and long-term vision. Smart city technologies offer opportunities to optimize infrastructure performance through data-driven management, but also raise concerns about privacy and surveillance.

Participatory planning processes engage community members in shaping their neighborhoods, ensuring that development reflects local values and needs. However, balancing diverse interests and managing conflicts between stakeholders remains challenging. Effective urban planning requires technical expertise, political skill, and genuine commitment to creating cities that are equitable, sustainable, and livable for all residents.`
    },
    {
        title: "Quantum Physics Fundamentals",
        author: "Dr. Robert Klein",
        category: "Physics",
        totalPages: 50,
        content: `Quantum physics represents one of the most profound and counterintuitive developments in the history of science. At the subatomic scale, matter and energy behave in ways that defy classical intuition, exhibiting properties such as wave-particle duality, superposition, and entanglement. These phenomena have not only revolutionized our understanding of nature but also enabled technologies that power modern civilization.

The wave-particle duality principle states that quantum entities exhibit both wave-like and particle-like properties depending on how they are observed. Electrons, for example, can produce interference patterns characteristic of waves when passed through a double slit, yet they are detected as discrete particles. This duality challenges our classical notions of what constitutes matter and forces us to adopt a probabilistic interpretation of physical reality.

Heisenberg's uncertainty principle establishes fundamental limits on the precision with which certain pairs of physical properties can be simultaneously known. The more precisely we measure a particle's position, the less precisely we can know its momentum, and vice versa. This is not merely a limitation of measurement technology but a fundamental feature of quantum systems that has profound implications for our understanding of causality and determinism.

Quantum entanglement describes a phenomenon where particles become correlated in such a way that the state of one particle instantaneously influences the state of another, regardless of the distance separating them. Einstein famously called this "spooky action at a distance" and was deeply troubled by its implications. However, experiments have repeatedly confirmed that entanglement is a real feature of quantum mechanics, leading to applications in quantum computing and cryptography.

The practical applications of quantum physics are vast and growing. Semiconductors, lasers, and magnetic resonance imaging all rely on quantum principles. Emerging quantum technologies promise even more dramatic advances, from quantum computers that could solve currently intractable problems to quantum sensors with unprecedented sensitivity. Understanding quantum physics is essential for anyone seeking to comprehend the technological landscape of the twenty-first century.`
    },
    {
        title: "Cultural Anthropology",
        author: "Prof. Maria Santos",
        category: "Anthropology",
        totalPages: 44,
        content: `Cultural anthropology explores the diversity of human societies and cultures, seeking to understand how people create meaning, organize social life, and adapt to their environments. Through ethnographic research and comparative analysis, anthropologists reveal both the remarkable variety of human cultural expressions and the underlying commonalities that unite our species.

The concept of culture encompasses the shared beliefs, values, practices, and material objects that characterize a group of people. Culture is learned rather than innate, transmitted from generation to generation through socialization and education. It shapes how individuals perceive the world, interpret experiences, and interact with others. Understanding culture is essential for navigating an increasingly interconnected and diverse world.

Kinship systems illustrate the cultural variability in how societies organize family relationships and social obligations. While all societies recognize some form of family, the specific rules governing marriage, descent, and inheritance vary enormously. Some societies trace descent through the father's line, others through the mother's, and still others recognize both. These differences reflect deeper cultural values and have profound implications for social structure and individual identity.

Economic anthropology examines how different societies organize production, distribution, and consumption. Market economies, characterized by monetary exchange and profit maximization, represent only one of many possible economic systems. Gift economies, based on reciprocal exchange and social obligation, operate according to different logics and serve different social functions. Understanding these alternatives challenges assumptions about human nature and economic behavior.

Globalization has intensified cultural contact and exchange, creating both opportunities and challenges. While increased connectivity can foster mutual understanding and cultural innovation, it also raises concerns about cultural homogenization and the loss of traditional practices. Anthropologists play a crucial role in documenting endangered cultures, advocating for indigenous rights, and promoting cultural diversity as a valuable human resource that enriches our collective heritage.`
    },
    {
        title: "Environmental Ethics",
        author: "Dr. Thomas Green",
        category: "Philosophy",
        totalPages: 40,
        content: `Environmental ethics examines the moral relationship between humans and the natural world, questioning traditional anthropocentric perspectives that view nature primarily as a resource for human use. As environmental degradation accelerates and biodiversity declines, ethical frameworks that recognize the intrinsic value of non-human nature have become increasingly important for guiding policy and individual behavior.

Anthropocentrism, the view that humans are the central or most significant entities in the universe, has dominated Western thought for centuries. This perspective justifies environmental exploitation based on human needs and desires, with little consideration for the welfare of other species or ecosystems. Critics argue that anthropocentrism has contributed to environmental crises by failing to recognize moral obligations to the non-human world.

Biocentrism extends moral consideration to all living beings, arguing that life itself has intrinsic value independent of its usefulness to humans. From this perspective, animals, plants, and even microorganisms deserve moral respect and should not be harmed unnecessarily. Biocentric ethics challenges practices such as factory farming, deforestation, and habitat destruction that treat living beings merely as means to human ends.

Ecocentrism goes further, attributing value to entire ecosystems and ecological processes rather than just individual organisms. This holistic approach recognizes that the health of ecosystems is essential for the well-being of all their constituents, including humans. Ecocentric ethics supports conservation efforts that protect wilderness areas, maintain biodiversity, and preserve ecological integrity for its own sake, not just for human benefit.

Applying environmental ethics to real-world decisions requires balancing competing values and interests. How should we weigh economic development against environmental protection? What obligations do we have to future generations? How can we ensure environmental justice, so that the burdens of pollution and resource depletion do not fall disproportionately on marginalized communities? Addressing these questions demands both philosophical reflection and practical wisdom, as we work to create a more sustainable and just relationship with the natural world.`
    },
    {
        title: "International Relations Theory",
        author: "Prof. Catherine Lee",
        category: "Political Science",
        totalPages: 47,
        content: `International relations theory seeks to explain patterns of cooperation and conflict among states in the global system. Different theoretical perspectives offer competing explanations for why states behave as they do, what motivates their foreign policy decisions, and how international order is maintained or disrupted. Understanding these theories is essential for analyzing contemporary global challenges and formulating effective diplomatic strategies.

Realism, one of the oldest and most influential theories, views international politics as a struggle for power among self-interested states. In the absence of a world government, states must rely on their own capabilities to ensure survival in an anarchic international system. Realists emphasize military strength, strategic alliances, and balance of power dynamics. They are skeptical of international institutions and moral considerations, arguing that states ultimately act according to national interest.

Liberalism offers a more optimistic view, emphasizing the potential for cooperation through international institutions, economic interdependence, and democratic governance. Liberal theorists argue that international organizations like the United Nations can facilitate cooperation by providing forums for negotiation, establishing norms, and monitoring compliance. Economic ties create mutual interests that discourage conflict, while democratic states are less likely to wage war against each other.

Constructivism challenges both realism and liberalism by emphasizing the role of ideas, norms, and identities in shaping state behavior. Constructivists argue that interests are not fixed but are socially constructed through interaction and discourse. International norms, such as human rights or sovereignty, influence what states consider legitimate and shape their policy choices. Changes in collective understandings can transform international politics, as seen in the abolition of slavery or the spread of democracy.

Contemporary global challenges, from climate change to terrorism to pandemic disease, require cooperation that transcends traditional state-centric approaches. Multilateral institutions, non-governmental organizations, and transnational networks play increasingly important roles in global governance. Understanding how these diverse actors interact and how international norms evolve is crucial for addressing the complex, interconnected problems of the twenty-first century.`
    },
    {
        title: "Neuroscience and Consciousness",
        author: "Dr. Andrew Foster",
        category: "Neuroscience",
        totalPages: 51,
        content: `Neuroscience has made remarkable progress in mapping the brain's structure and understanding its functions, yet consciousness remains one of science's greatest mysteries. How do billions of neurons firing in complex patterns give rise to subjective experience? Why does it feel like something to be conscious? These questions lie at the intersection of neuroscience, philosophy, and cognitive science, challenging our understanding of mind and matter.

The neural correlates of consciousness refer to the specific brain processes associated with conscious experience. Neuroimaging studies have identified networks of brain regions that are consistently active during conscious awareness, including areas in the prefrontal cortex and posterior parietal cortex. However, identifying neural correlates does not fully explain how physical processes produce subjective experience, a puzzle known as the "hard problem" of consciousness.

Different theories attempt to explain consciousness in neural terms. Global workspace theory proposes that consciousness arises when information is broadcast widely across the brain, becoming available to multiple cognitive systems. Integrated information theory suggests that consciousness corresponds to the degree of integrated information in a system, potentially allowing for consciousness in non-biological systems. These theories make testable predictions but remain controversial.

Studies of altered states of consciousness provide insights into the neural basis of awareness. Research on anesthesia, sleep, meditation, and psychedelic experiences reveals how changes in brain activity correspond to changes in conscious experience. Disorders of consciousness, such as coma and vegetative states, raise profound ethical questions about personhood, quality of life, and end-of-life decisions.

Understanding consciousness has implications far beyond academic curiosity. It informs debates about animal welfare, artificial intelligence, and the nature of personal identity. As neuroscience advances, we may develop technologies to enhance cognitive abilities, treat mental disorders more effectively, or even create artificial consciousness. These possibilities demand careful ethical reflection on what it means to be conscious and how we should value different forms of awareness.`
    },
    {
        title: "History of Scientific Revolution",
        author: "Prof. William Harris",
        category: "History of Science",
        totalPages: 46,
        content: `The Scientific Revolution of the sixteenth and seventeenth centuries fundamentally transformed human understanding of the natural world and established the foundations of modern science. This period witnessed the overthrow of ancient authorities, the development of new methods of inquiry, and discoveries that challenged long-held beliefs about the cosmos, matter, and life itself.

The Copernican Revolution exemplifies the radical nature of this transformation. For centuries, the geocentric model of Ptolemy, which placed Earth at the center of the universe, had been accepted as truth. Copernicus proposed a heliocentric model with the Sun at the center, a theory that contradicted both common sense observation and religious doctrine. Despite initial resistance, the work of Kepler, Galileo, and Newton eventually established the heliocentric model as scientific fact.

The development of the experimental method marked a crucial methodological innovation. Rather than relying solely on logical deduction from first principles, scientists began to test hypotheses through controlled experiments and careful observation. Francis Bacon advocated for inductive reasoning based on empirical evidence, while René Descartes emphasized mathematical reasoning and systematic doubt. These complementary approaches laid the groundwork for modern scientific methodology.

The mechanistic philosophy that emerged during this period viewed nature as a machine governed by mathematical laws. This perspective, articulated most fully by Newton's laws of motion and universal gravitation, suggested that natural phenomena could be explained without reference to purposes or divine intervention. The success of mechanistic explanations in physics encouraged attempts to apply similar approaches to chemistry, biology, and even human behavior.

The Scientific Revolution had profound social and cultural consequences. It challenged the authority of ancient texts and religious institutions, contributing to the Enlightenment emphasis on reason and individual judgment. Scientific societies and journals created new institutions for sharing knowledge and establishing credibility. The practical applications of scientific knowledge in technology and medicine demonstrated its value, leading to increased support for scientific research and education. Understanding this historical transformation helps us appreciate both the achievements and limitations of modern science.`
    },
    {
        title: "Sociology of Education",
        author: "Dr. Jennifer Brown",
        category: "Sociology",
        totalPages: 43,
        content: `Education is a fundamental social institution that shapes individual opportunities and reproduces or challenges social inequalities. Sociologists examine how educational systems reflect broader social structures, how they influence social mobility, and how they can be reformed to promote greater equity. Understanding the sociology of education is essential for addressing persistent achievement gaps and ensuring that all students have opportunities to succeed.

Social reproduction theory argues that schools tend to perpetuate existing class structures rather than providing equal opportunities for advancement. Students from privileged backgrounds enter school with cultural capital—knowledge, skills, and dispositions valued by educational institutions—that gives them advantages over their less privileged peers. Teachers may have higher expectations for middle-class students and provide them with more challenging curricula, creating a self-fulfilling prophecy that reinforces inequality.

The hidden curriculum refers to the implicit lessons that schools teach beyond the formal academic content. Through rules, routines, and social interactions, students learn about authority, conformity, and their place in social hierarchies. Schools socialize students into particular roles, preparing working-class students for subordinate positions while grooming middle-class students for professional careers. Recognizing the hidden curriculum is crucial for understanding how schools shape students' identities and aspirations.

Educational tracking, the practice of grouping students by perceived ability, has significant consequences for student outcomes. While proponents argue that tracking allows teachers to tailor instruction to students' needs, critics point out that track placement often reflects social class and race rather than actual ability. Students in lower tracks receive less challenging curricula and have fewer opportunities to develop advanced skills, limiting their future options.

Reform efforts aimed at promoting educational equity must address both school-level factors and broader social inequalities. Increasing funding for schools in disadvantaged communities, recruiting and retaining high-quality teachers, and implementing culturally responsive curricula can improve outcomes. However, educational reform alone cannot overcome the effects of poverty, discrimination, and unequal access to resources outside of school. Achieving educational equity requires comprehensive social policies that address the root causes of inequality.`
    },
    {
        title: "Renewable Energy Technologies",
        author: "Dr. Patricia Kumar",
        category: "Engineering",
        totalPages: 49,
        content: `Renewable energy technologies are essential for addressing climate change and transitioning to a sustainable energy future. Solar, wind, hydroelectric, geothermal, and biomass energy offer alternatives to fossil fuels that can meet growing energy demands while reducing greenhouse gas emissions. Advances in technology and declining costs have made renewable energy increasingly competitive, but significant challenges remain in scaling up deployment and integrating these sources into existing energy systems.

Solar photovoltaic technology converts sunlight directly into electricity using semiconductor materials. The efficiency of solar panels has improved dramatically over the past decades, while costs have fallen by more than 90 percent. Solar energy is now the cheapest source of electricity in many parts of the world, making it an attractive option for both utility-scale power plants and distributed rooftop installations. However, solar energy is intermittent, requiring energy storage or backup power sources to ensure reliable supply.

Wind energy harnesses the kinetic energy of moving air to generate electricity through turbines. Modern wind turbines are marvels of engineering, with rotor diameters exceeding 150 meters and capacities of 10 megawatts or more. Offshore wind farms, located in coastal waters where winds are stronger and more consistent, represent a rapidly growing sector. Like solar, wind energy faces intermittency challenges and requires careful siting to minimize environmental impacts on birds and bats.

Energy storage technologies are crucial for managing the variability of renewable energy sources. Lithium-ion batteries, which have become ubiquitous in consumer electronics and electric vehicles, are increasingly used for grid-scale storage. Other storage technologies, including pumped hydroelectric storage, compressed air energy storage, and emerging options like flow batteries and hydrogen, offer different advantages for various applications. Improving storage capacity and reducing costs are key priorities for enabling higher penetrations of renewable energy.

Grid integration of renewable energy requires modernizing electricity infrastructure and developing smart grid technologies. Advanced forecasting, demand response programs, and flexible generation sources can help balance supply and demand in real-time. International transmission networks can share renewable energy across regions, smoothing out local variations. Achieving a fully renewable energy system will require not only technological innovation but also supportive policies, market reforms, and public acceptance of necessary infrastructure development.`
    },
    {
        title: "Linguistic Theory and Language Acquisition",
        author: "Prof. Richard Adams",
        category: "Linguistics",
        totalPages: 41,
        content: `Linguistics is the scientific study of language, examining its structure, use, and evolution. Linguistic theory seeks to understand the universal principles underlying all human languages while accounting for the remarkable diversity of linguistic forms. Language acquisition research investigates how children learn their native languages and how adults acquire second languages, revealing insights into human cognition and learning.

Generative grammar, pioneered by Noam Chomsky, revolutionized linguistic theory by proposing that humans possess an innate language faculty. According to this view, children are born with universal grammar—a set of principles and parameters that constrain possible language structures. This innate capacity explains how children can acquire complex grammatical systems rapidly and with limited input, a phenomenon known as the poverty of the stimulus argument.

Phonology studies the sound systems of languages, examining how speech sounds are organized and patterned. Every language has a specific inventory of phonemes—the smallest units of sound that distinguish meaning—and rules governing how these sounds can be combined. Phonological processes such as assimilation, deletion, and insertion shape the pronunciation of words in context. Understanding phonology is essential for addressing speech disorders and developing speech recognition technologies.

Syntax analyzes sentence structure and the rules governing how words combine to form grammatical sentences. Syntactic theories propose hierarchical structures that represent relationships among sentence constituents. Transformational rules can derive surface structures from underlying deep structures, accounting for phenomena such as question formation and passive voice. Cross-linguistic syntactic variation reveals both universal tendencies and language-specific patterns.

Language acquisition research has identified critical periods during which language learning is most efficient. Children exposed to language during early childhood acquire native-like proficiency effortlessly, while adults learning second languages typically retain foreign accents and struggle with certain grammatical structures. However, the extent and nature of critical periods remain debated. Understanding language acquisition has practical applications in education, helping teachers develop effective methods for language instruction and supporting children with language delays or disorders.`
    }
];

async function seedBooks() {
    try {
        console.log('📖 Seeding books...');

        // Check existing books count
        const existingCount = await Book.count();
        if (existingCount >= 15) {
            console.log(`⚠️  Found ${existingCount} existing books. Skipping seed...`);
            return;
        }

        // Delete existing books if any but less than 15
        if (existingCount > 0) {
            await Book.destroy({ where: {} });
            console.log(`🗑️  Cleared ${existingCount} existing books`);
        }

        // Insert all books
        await Book.bulkCreate(academicBooks);
        console.log(`✅ Seeded ${academicBooks.length} academic books`);

    } catch (error) {
        console.error('❌ Error seeding books:', error);
        throw error;
    }
}

// Run if called directly
if (require.main === module) {
    const { sequelize } = require('../../models');
    sequelize.authenticate()
        .then(() => seedBooks())
        .then(() => {
            console.log('✅ Books seeding completed');
            process.exit(0);
        })
        .catch(err => {
            console.error('❌ Books seeding failed:', err);
            process.exit(1);
        });
}

module.exports = seedBooks;
