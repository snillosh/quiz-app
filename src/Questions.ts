import type {Question} from "./models/Question.ts";

export function selectedRandomQuestions(count: number) : Question[]
{
    const fullQuestions = getQuestions();

    if (count > fullQuestions.length)
    {
        throw new Error("Cannot select questions greater than the number of questions available.");
    }

    if (count < 0)
    {
        throw new Error("Count cannot be less than 0.");
    }

    const selectedQuestions : Question[] = [];

    for (let i = 0; i < count; i++)
    {
        let randomIndex: number = 0;

        do {
            randomIndex = Math.floor(Math.random() * fullQuestions.length);
        } while (selectedQuestions.some(q => q.id === fullQuestions[randomIndex].id))

        fullQuestions[randomIndex].answer = shuffle(fullQuestions[randomIndex].answer);

        selectedQuestions.push(fullQuestions[randomIndex]);
    }

    return selectedQuestions;
}

function shuffle<T>(items: T[]): T[] {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function getQuestions(): Question[] {
    return [
        {
            id: 0,
            question: "What is the main role of the House of Commons?",
            answer: [{id: 0, title: "To create and scrutinise laws", isCorrect: true}, {id: 1, title: "To command the armed forces directly", isCorrect: false}, {id: 2, title: "To appoint judges to the Supreme Court", isCorrect: false}, {id: 3, title: "To run local councils", isCorrect: false}]
        },
        {
            id: 1,
            question: "What is the main role of the House of Lords?",
            answer: [{id: 0, title: "To review and suggest amendments to legislation", isCorrect: true}, {id: 1, title: "To choose the Prime Minister after every election", isCorrect: false}, {id: 2, title: "To directly collect income tax", isCorrect: false}, {id: 3, title: "To run elections", isCorrect: false}]
        },
        {
            id: 2,
            question: "Who is the head of state of the United Kingdom?",
            answer: [{id: 0, title: "The Monarch", isCorrect: true}, {id: 1, title: "The Prime Minister", isCorrect: false}, {id: 2, title: "The Chancellor of the Exchequer", isCorrect: false}, {id: 3, title: "The Speaker of the House of Commons", isCorrect: false}]
        },
        {
            id: 3,
            question: "Who is usually the head of the UK Government?",
            answer: [{id: 0, title: "The Prime Minister", isCorrect: true}, {id: 1, title: "The Monarch", isCorrect: false}, {id: 2, title: "The Lord Speaker", isCorrect: false}, {id: 3, title: "The Mayor of London", isCorrect: false}]
        },
        {
            id: 4,
            question: "What is a Member of Parliament commonly called?",
            answer: [{id: 0, title: "An MP", isCorrect: true}, {id: 1, title: "An MLA", isCorrect: false}, {id: 2, title: "An MSP", isCorrect: false}, {id: 3, title: "A peer", isCorrect: false}]
        },
        {
            id: 5,
            question: "What does a constituency represent in a UK general election?",
            answer: [{id: 0, title: "A geographical area that elects one MP", isCorrect: true}, {id: 1, title: "A political party's national headquarters", isCorrect: false}, {id: 2, title: "A committee in the House of Lords", isCorrect: false}, {id: 3, title: "A local council department", isCorrect: false}]
        },
        {
            id: 6,
            question: "What voting system is used for UK general elections to the House of Commons?",
            answer: [{id: 0, title: "First Past the Post", isCorrect: true}, {id: 1, title: "Proportional Representation", isCorrect: false}, {id: 2, title: "Single Transferable Vote", isCorrect: false}, {id: 3, title: "Alternative Vote Plus", isCorrect: false}]
        },
        {
            id: 7,
            question: "Under First Past the Post, how does a candidate usually win a constituency?",
            answer: [{id: 0, title: "By receiving more votes than any other candidate", isCorrect: true}, {id: 1, title: "By receiving over 50% of all votes", isCorrect: false}, {id: 2, title: "By being ranked first and second by most voters", isCorrect: false}, {id: 3, title: "By being chosen by Parliament", isCorrect: false}]
        },
        {
            id: 8,
            question: "What is a manifesto?",
            answer: [{id: 0, title: "A party's published set of policies and promises", isCorrect: true}, {id: 1, title: "A legal order from a judge", isCorrect: false}, {id: 2, title: "A parliamentary voting record", isCorrect: false}, {id: 3, title: "A local council tax bill", isCorrect: false}]
        },
        {
            id: 9,
            question: "What is the Cabinet?",
            answer: [{id: 0, title: "Senior government ministers chosen by the Prime Minister", isCorrect: true}, {id: 1, title: "All MPs in Parliament", isCorrect: false}, {id: 2, title: "All members of the House of Lords", isCorrect: false}, {id: 3, title: "The civil service leadership board", isCorrect: false}]
        },
        {
            id: 10,
            question: "What is the role of the Chancellor of the Exchequer?",
            answer: [{id: 0, title: "To manage public finances and present the Budget", isCorrect: true}, {id: 1, title: "To chair the House of Commons", isCorrect: false}, {id: 2, title: "To command the police", isCorrect: false}, {id: 3, title: "To run the NHS directly", isCorrect: false}]
        },
        {
            id: 11,
            question: "What is the UK Budget?",
            answer: [{id: 0, title: "A statement of government taxation and spending plans", isCorrect: true}, {id: 1, title: "A list of all parliamentary candidates", isCorrect: false}, {id: 2, title: "A royal speech opening Parliament", isCorrect: false}, {id: 3, title: "A report written by local councils only", isCorrect: false}]
        },
        {
            id: 12,
            question: "What is income tax?",
            answer: [{id: 0, title: "A tax on income earned by individuals", isCorrect: true}, {id: 1, title: "A tax only on imported goods", isCorrect: false}, {id: 2, title: "A tax paid only by companies", isCorrect: false}, {id: 3, title: "A charge on voting registration", isCorrect: false}]
        },
        {
            id: 13,
            question: "What is VAT?",
            answer: [{id: 0, title: "A tax on many goods and services", isCorrect: true}, {id: 1, title: "A tax only on wages", isCorrect: false}, {id: 2, title: "A tax only on property sales", isCorrect: false}, {id: 3, title: "A tax paid only by local councils", isCorrect: false}]
        },
        {
            id: 14,
            question: "What is National Insurance mainly associated with?",
            answer: [{id: 0, title: "Contributions linked to work and state benefits", isCorrect: true}, {id: 1, title: "A tax on foreign holidays", isCorrect: false}, {id: 2, title: "A fee for voting", isCorrect: false}, {id: 3, title: "A charge paid only by pensioners", isCorrect: false}]
        },
        {
            id: 15,
            question: "What does GDP stand for?",
            answer: [{id: 0, title: "Gross Domestic Product", isCorrect: true}, {id: 1, title: "General Domestic Programme", isCorrect: false}, {id: 2, title: "Government Debt Percentage", isCorrect: false}, {id: 3, title: "Gross Development Policy", isCorrect: false}]
        },
        {
            id: 16,
            question: "What does inflation mean?",
            answer: [{id: 0, title: "A general rise in prices over time", isCorrect: true}, {id: 1, title: "A fall in government borrowing", isCorrect: false}, {id: 2, title: "A rise in the number of MPs", isCorrect: false}, {id: 3, title: "A reduction in interest rates", isCorrect: false}]
        },
        {
            id: 17,
            question: "What institution sets the UK's Bank Rate?",
            answer: [{id: 0, title: "The Bank of England", isCorrect: true}, {id: 1, title: "The House of Lords", isCorrect: false}, {id: 2, title: "The Supreme Court", isCorrect: false}, {id: 3, title: "Local councils", isCorrect: false}]
        },
        {
            id: 18,
            question: "What is public spending?",
            answer: [{id: 0, title: "Money spent by government on services and commitments", isCorrect: true}, {id: 1, title: "Money spent only by private companies", isCorrect: false}, {id: 2, title: "Money spent by voters during elections", isCorrect: false}, {id: 3, title: "Money spent only by the monarchy", isCorrect: false}]
        },
        {
            id: 19,
            question: "What is government borrowing?",
            answer: [{id: 0, title: "Money the government raises by taking on debt", isCorrect: true}, {id: 1, title: "Money paid by MPs to join Parliament", isCorrect: false}, {id: 2, title: "Money donated to political parties", isCorrect: false}, {id: 3, title: "Money collected through parking fines only", isCorrect: false}]
        },
        {
            id: 20,
            question: "What is a by-election?",
            answer: [{id: 0, title: "An election held to fill a vacant parliamentary seat", isCorrect: true}, {id: 1, title: "A national election for every MP", isCorrect: false}, {id: 2, title: "A vote held only in the House of Lords", isCorrect: false}, {id: 3, title: "A referendum on local tax", isCorrect: false}]
        },
        {
            id: 21,
            question: "What is a referendum?",
            answer: [{id: 0, title: "A direct public vote on a specific question", isCorrect: true}, {id: 1, title: "A vote only among Cabinet ministers", isCorrect: false}, {id: 2, title: "A committee report", isCorrect: false}, {id: 3, title: "A court ruling", isCorrect: false}]
        },
        {
            id: 22,
            question: "What is the Opposition in Parliament?",
            answer: [{id: 0, title: "The largest party or parties not in government", isCorrect: true}, {id: 1, title: "The civil service", isCorrect: false}, {id: 2, title: "The judiciary", isCorrect: false}, {id: 3, title: "The monarchy", isCorrect: false}]
        },
        {
            id: 23,
            question: "What is Prime Minister's Questions?",
            answer: [{id: 0, title: "A regular session where MPs question the Prime Minister", isCorrect: true}, {id: 1, title: "A written exam for Cabinet ministers", isCorrect: false}, {id: 2, title: "A weekly vote to choose the Prime Minister", isCorrect: false}, {id: 3, title: "A court hearing about government policy", isCorrect: false}]
        },
        {
            id: 24,
            question: "What is the Speaker of the House of Commons responsible for?",
            answer: [{id: 0, title: "Chairing Commons debates and maintaining order", isCorrect: true}, {id: 1, title: "Writing party manifestos", isCorrect: false}, {id: 2, title: "Running the Treasury", isCorrect: false}, {id: 3, title: "Commanding the armed forces", isCorrect: false}]
        },
        {
            id: 25,
            question: "What is the civil service?",
            answer: [{id: 0, title: "Politically neutral officials who help implement government policy", isCorrect: true}, {id: 1, title: "The group of elected MPs from the governing party", isCorrect: false}, {id: 2, title: "The UK's police forces collectively", isCorrect: false}, {id: 3, title: "A political party membership scheme", isCorrect: false}]
        },
        {
            id: 26,
            question: "What is judicial independence?",
            answer: [{id: 0, title: "Judges should make decisions free from political pressure", isCorrect: true}, {id: 1, title: "Judges should follow party manifestos", isCorrect: false}, {id: 2, title: "Judges should be elected at every general election", isCorrect: false}, {id: 3, title: "Judges should sit in the Cabinet", isCorrect: false}]
        },
        {
            id: 27,
            question: "What is the UK Supreme Court?",
            answer: [{id: 0, title: "The highest court of appeal for many UK legal matters", isCorrect: true}, {id: 1, title: "A committee of the House of Commons", isCorrect: false}, {id: 2, title: "The body that writes the Budget", isCorrect: false}, {id: 3, title: "The organisation that runs general elections", isCorrect: false}]
        },
        {
            id: 28,
            question: "What is common law?",
            answer: [{id: 0, title: "Law developed through court decisions and precedent", isCorrect: true}, {id: 1, title: "Law made only by local councils", isCorrect: false}, {id: 2, title: "Law that applies only during wartime", isCorrect: false}, {id: 3, title: "Law written only in party manifestos", isCorrect: false}]
        },
        {
            id: 29,
            question: "What is an Act of Parliament?",
            answer: [{id: 0, title: "A law passed by Parliament and given Royal Assent", isCorrect: true}, {id: 1, title: "A speech by the Prime Minister", isCorrect: false}, {id: 2, title: "A decision by a local mayor", isCorrect: false}, {id: 3, title: "A police instruction", isCorrect: false}]
        },
        {
            id: 30,
            question: "What is Royal Assent?",
            answer: [{id: 0, title: "The formal approval that makes a Bill into an Act", isCorrect: true}, {id: 1, title: "The Monarch choosing the Speaker", isCorrect: false}, {id: 2, title: "A Cabinet reshuffle", isCorrect: false}, {id: 3, title: "The publication of election results", isCorrect: false}]
        },
        {
            id: 31,
            question: "What is a Bill in Parliament?",
            answer: [{id: 0, title: "A proposed law being considered by Parliament", isCorrect: true}, {id: 1, title: "A tax receipt from HMRC", isCorrect: false}, {id: 2, title: "A written question from a voter", isCorrect: false}, {id: 3, title: "A local council invoice", isCorrect: false}]
        },
        {
            id: 32,
            question: "What does devolution mean in UK politics?",
            answer: [{id: 0, title: "Powers transferred from the UK Parliament to governments or assemblies in parts of the UK", isCorrect: true}, {id: 1, title: "The abolition of Parliament", isCorrect: false}, {id: 2, title: "The privatisation of public services", isCorrect: false}, {id: 3, title: "The transfer of all powers to local councils only", isCorrect: false}]
        },
        {
            id: 33,
            question: "Which body is the devolved legislature for Scotland?",
            answer: [{id: 0, title: "The Scottish Parliament", isCorrect: true}, {id: 1, title: "The Scottish Cabinet Office", isCorrect: false}, {id: 2, title: "The House of Lords Scotland Committee", isCorrect: false}, {id: 3, title: "The Supreme Council of Scotland", isCorrect: false}]
        },
        {
            id: 34,
            question: "Which body is the devolved legislature for Wales?",
            answer: [{id: 0, title: "Senedd Cymru / the Welsh Parliament", isCorrect: true}, {id: 1, title: "The Welsh House of Commons", isCorrect: false}, {id: 2, title: "The Cardiff Assembly of MPs", isCorrect: false}, {id: 3, title: "The Welsh Supreme Court", isCorrect: false}]
        },
        {
            id: 35,
            question: "Which body is the devolved legislature for Northern Ireland?",
            answer: [{id: 0, title: "The Northern Ireland Assembly", isCorrect: true}, {id: 1, title: "The Belfast House of Lords", isCorrect: false}, {id: 2, title: "The Ulster Commons", isCorrect: false}, {id: 3, title: "The Irish Senate", isCorrect: false}]
        },
        {
            id: 36,
            question: "Which of these is generally a devolved matter in Scotland?",
            answer: [{id: 0, title: "Health policy", isCorrect: true}, {id: 1, title: "UK foreign policy", isCorrect: false}, {id: 2, title: "Declaring war", isCorrect: false}, {id: 3, title: "Issuing UK passports", isCorrect: false}]
        },
        {
            id: 37,
            question: "Which of these is generally reserved to the UK Government?",
            answer: [{id: 0, title: "Foreign affairs", isCorrect: true}, {id: 1, title: "Scottish school curriculum", isCorrect: false}, {id: 2, title: "Welsh health services", isCorrect: false}, {id: 3, title: "Northern Ireland local planning", isCorrect: false}]
        },
        {
            id: 38,
            question: "What is local government mainly responsible for?",
            answer: [{id: 0, title: "Local services such as planning, waste collection, and social care", isCorrect: true}, {id: 1, title: "Declaring war", isCorrect: false}, {id: 2, title: "Setting the Bank Rate", isCorrect: false}, {id: 3, title: "Appointing Supreme Court justices alone", isCorrect: false}]
        },
        {
            id: 39,
            question: "What is council tax?",
            answer: [{id: 0, title: "A local tax charged on domestic property", isCorrect: true}, {id: 1, title: "A tax only on company profits", isCorrect: false}, {id: 2, title: "A fee for joining a political party", isCorrect: false}, {id: 3, title: "A tax on imported goods", isCorrect: false}]
        },
        {
            id: 40,
            question: "What is the NHS primarily funded through?",
            answer: [{id: 0, title: "General taxation and public funding", isCorrect: true}, {id: 1, title: "Only private insurance payments", isCorrect: false}, {id: 2, title: "Only local lottery tickets", isCorrect: false}, {id: 3, title: "Only donations from political parties", isCorrect: false}]
        },
        {
            id: 41,
            question: "What is the welfare state?",
            answer: [{id: 0, title: "A system of public support such as benefits, pensions, healthcare, and social services", isCorrect: true}, {id: 1, title: "A private investment club", isCorrect: false}, {id: 2, title: "A system where only charities provide public services", isCorrect: false}, {id: 3, title: "A law banning public spending", isCorrect: false}]
        },
        {
            id: 42,
            question: "What is Universal Credit?",
            answer: [{id: 0, title: "A UK benefit payment that combines several means-tested benefits", isCorrect: true}, {id: 1, title: "A tax on credit cards", isCorrect: false}, {id: 2, title: "A pension paid to all adults regardless of age", isCorrect: false}, {id: 3, title: "A student loan only for university fees", isCorrect: false}]
        },
        {
            id: 43,
            question: "What is a trade union?",
            answer: [{id: 0, title: "An organisation representing workers' interests", isCorrect: true}, {id: 1, title: "A court for business disputes", isCorrect: false}, {id: 2, title: "A political polling company", isCorrect: false}, {id: 3, title: "A group of government ministers", isCorrect: false}]
        },
        {
            id: 44,
            question: "What is collective bargaining?",
            answer: [{id: 0, title: "Negotiation between employers and worker representatives", isCorrect: true}, {id: 1, title: "A general election counting method", isCorrect: false}, {id: 2, title: "A court sentencing process", isCorrect: false}, {id: 3, title: "A Cabinet voting procedure", isCorrect: false}]
        },
        {
            id: 45,
            question: "What is privatisation?",
            answer: [{id: 0, title: "Moving an organisation or service from public ownership to private ownership", isCorrect: true}, {id: 1, title: "Increasing public ownership of private firms", isCorrect: false}, {id: 2, title: "Reducing all taxes to zero", isCorrect: false}, {id: 3, title: "Giving Parliament more seats", isCorrect: false}]
        },
        {
            id: 46,
            question: "What is nationalisation?",
            answer: [{id: 0, title: "Bringing an organisation or industry into public ownership", isCorrect: true}, {id: 1, title: "Selling public services to private firms", isCorrect: false}, {id: 2, title: "Reducing the number of MPs", isCorrect: false}, {id: 3, title: "Changing constituency boundaries", isCorrect: false}]
        },
        {
            id: 47,
            question: "What is a marginal seat?",
            answer: [{id: 0, title: "A constituency where the winning majority is small", isCorrect: true}, {id: 1, title: "A seat in the House of Lords", isCorrect: false}, {id: 2, title: "A council office outside London", isCorrect: false}, {id: 3, title: "A constituency with no voters", isCorrect: false}]
        },
        {
            id: 48,
            question: "What is a safe seat?",
            answer: [{id: 0, title: "A constituency a party is very likely to retain", isCorrect: true}, {id: 1, title: "A seat reserved for the Speaker only", isCorrect: false}, {id: 2, title: "A seat with no election contest", isCorrect: false}, {id: 3, title: "A House of Lords seat", isCorrect: false}]
        },
        {
            id: 49,
            question: "What is a swing in election analysis?",
            answer: [{id: 0, title: "A change in vote share from one party to another", isCorrect: true}, {id: 1, title: "A change in the Monarch", isCorrect: false}, {id: 2, title: "A method of appointing judges", isCorrect: false}, {id: 3, title: "A type of local tax", isCorrect: false}]
        },
        {
            id: 50,
            question: "What is voter turnout?",
            answer: [{id: 0, title: "The percentage or number of eligible voters who vote", isCorrect: true}, {id: 1, title: "The number of parties in Parliament", isCorrect: false}, {id: 2, title: "The amount of tax collected in an election year", isCorrect: false}, {id: 3, title: "The number of MPs in the Cabinet", isCorrect: false}]
        },
        {
            id: 51,
            question: "What is political canvassing?",
            answer: [{id: 0, title: "Contacting voters to persuade them or gather voting intentions", isCorrect: true}, {id: 1, title: "Counting ballots after polls close", isCorrect: false}, {id: 2, title: "A court process for election fraud only", isCorrect: false}, {id: 3, title: "Writing the Budget", isCorrect: false}]
        },
        {
            id: 52,
            question: "What is a polling station?",
            answer: [{id: 0, title: "A place where people go to vote", isCorrect: true}, {id: 1, title: "A TV studio for election debates", isCorrect: false}, {id: 2, title: "A court that checks election law", isCorrect: false}, {id: 3, title: "A civil service office", isCorrect: false}]
        },
        {
            id: 53,
            question: "What is a postal vote?",
            answer: [{id: 0, title: "A vote submitted by post rather than in person at a polling station", isCorrect: true}, {id: 1, title: "A vote cast only by postal workers", isCorrect: false}, {id: 2, title: "A vote sent to the House of Lords", isCorrect: false}, {id: 3, title: "A vote used only in referendums", isCorrect: false}]
        },
        {
            id: 54,
            question: "What is an independent candidate?",
            answer: [{id: 0, title: "A candidate not standing for a political party", isCorrect: true}, {id: 1, title: "A candidate chosen by the Monarch", isCorrect: false}, {id: 2, title: "A candidate who cannot vote", isCorrect: false}, {id: 3, title: "A candidate automatically elected", isCorrect: false}]
        },
        {
            id: 55,
            question: "What is a coalition government?",
            answer: [{id: 0, title: "A government formed by two or more parties working together", isCorrect: true}, {id: 1, title: "A government made only of judges", isCorrect: false}, {id: 2, title: "A government formed by the House of Lords alone", isCorrect: false}, {id: 3, title: "A government with no Prime Minister", isCorrect: false}]
        },
        {
            id: 56,
            question: "What is a minority government?",
            answer: [{id: 0, title: "A government that does not have a majority of seats in the House of Commons", isCorrect: true}, {id: 1, title: "A government made only of smaller parties", isCorrect: false}, {id: 2, title: "A government with fewer than five ministers", isCorrect: false}, {id: 3, title: "A government formed only by local councils", isCorrect: false}]
        },
        {
            id: 57,
            question: "What is a confidence vote?",
            answer: [{id: 0, title: "A vote testing whether the government or leader retains support", isCorrect: true}, {id: 1, title: "A vote to choose the Monarch", isCorrect: false}, {id: 2, title: "A vote on local bin collections", isCorrect: false}, {id: 3, title: "A vote held only by judges", isCorrect: false}]
        },
        {
            id: 58,
            question: "What is a select committee?",
            answer: [{id: 0, title: "A parliamentary committee that examines specific policy areas or government work", isCorrect: true}, {id: 1, title: "A committee that selects the Monarch", isCorrect: false}, {id: 2, title: "A group that writes party slogans", isCorrect: false}, {id: 3, title: "A council tax appeals panel only", isCorrect: false}]
        },
        {
            id: 59,
            question: "What does scrutiny mean in Parliament?",
            answer: [{id: 0, title: "Examining and challenging government actions and proposals", isCorrect: true}, {id: 1, title: "Automatically approving all legislation", isCorrect: false}, {id: 2, title: "Replacing courts with MPs", isCorrect: false}, {id: 3, title: "Running political advertisements", isCorrect: false}]
        },
        {
            id: 60,
            question: "What is lobbying?",
            answer: [{id: 0, title: "Trying to influence political decisions or policy", isCorrect: true}, {id: 1, title: "Voting secretly in a general election", isCorrect: false}, {id: 2, title: "Counting ballots", isCorrect: false}, {id: 3, title: "Running a court case", isCorrect: false}]
        },
        {
            id: 61,
            question: "What is a political donation?",
            answer: [{id: 0, title: "Money or support given to a political party or campaign", isCorrect: true}, {id: 1, title: "A tax refund from HMRC", isCorrect: false}, {id: 2, title: "A payment to every voter", isCorrect: false}, {id: 3, title: "A court fine paid by MPs", isCorrect: false}]
        },
        {
            id: 62,
            question: "What is a conflict of interest?",
            answer: [{id: 0, title: "A situation where someone's personal interests could improperly influence their duties", isCorrect: true}, {id: 1, title: "A disagreement between two voters only", isCorrect: false}, {id: 2, title: "A normal election campaign", isCorrect: false}, {id: 3, title: "A budget surplus", isCorrect: false}]
        },
        {
            id: 63,
            question: "What is a free press?",
            answer: [{id: 0, title: "Media able to report and criticise without improper state control", isCorrect: true}, {id: 1, title: "Newspapers funded only by government", isCorrect: false}, {id: 2, title: "A law banning political reporting", isCorrect: false}, {id: 3, title: "A press conference without journalists", isCorrect: false}]
        },
        {
            id: 64,
            question: "What is misinformation?",
            answer: [{id: 0, title: "False or inaccurate information, whether or not shared deliberately", isCorrect: true}, {id: 1, title: "Information always verified by Parliament", isCorrect: false}, {id: 2, title: "A legal voting method", isCorrect: false}, {id: 3, title: "A type of income tax", isCorrect: false}]
        },
        {
            id: 65,
            question: "What is disinformation?",
            answer: [{id: 0, title: "False information deliberately spread to mislead", isCorrect: true}, {id: 1, title: "Any disagreement in Parliament", isCorrect: false}, {id: 2, title: "A neutral statistics release", isCorrect: false}, {id: 3, title: "A tax on newspapers", isCorrect: false}]
        },
        {
            id: 66,
            question: "Why is checking sources important in politics?",
            answer: [{id: 0, title: "It helps judge whether claims are reliable", isCorrect: true}, {id: 1, title: "It guarantees every opinion is false", isCorrect: false}, {id: 2, title: "It replaces voting", isCorrect: false}, {id: 3, title: "It removes the need for elections", isCorrect: false}]
        },
        {
            id: 67,
            question: "What is a think tank?",
            answer: [{id: 0, title: "An organisation that researches and promotes policy ideas", isCorrect: true}, {id: 1, title: "A military vehicle owned by Parliament", isCorrect: false}, {id: 2, title: "A polling station", isCorrect: false}, {id: 3, title: "A court for political cases only", isCorrect: false}]
        },
        {
            id: 68,
            question: "What is a pressure group?",
            answer: [{id: 0, title: "An organisation that campaigns to influence policy", isCorrect: true}, {id: 1, title: "A government department", isCorrect: false}, {id: 2, title: "A type of parliamentary seat", isCorrect: false}, {id: 3, title: "A court committee", isCorrect: false}]
        },
        {
            id: 69,
            question: "What is proportional representation?",
            answer: [{id: 0, title: "An electoral system aiming to allocate seats broadly in line with vote share", isCorrect: true}, {id: 1, title: "A system where only the largest party wins seats", isCorrect: false}, {id: 2, title: "A method for choosing judges", isCorrect: false}, {id: 3, title: "A way to calculate council tax bands", isCorrect: false}]
        },
        {
            id: 70,
            question: "What is the Single Transferable Vote?",
            answer: [{id: 0, title: "A voting system where voters rank candidates and votes can transfer", isCorrect: true}, {id: 1, title: "A system where voters can vote twice", isCorrect: false}, {id: 2, title: "A method used for UK general elections to Westminster", isCorrect: false}, {id: 3, title: "A tax rule for single people", isCorrect: false}]
        },
        {
            id: 71,
            question: "What is the role of the Electoral Commission?",
            answer: [{id: 0, title: "To oversee elections and regulate political finance in the UK", isCorrect: true}, {id: 1, title: "To choose the Prime Minister", isCorrect: false}, {id: 2, title: "To write manifestos", isCorrect: false}, {id: 3, title: "To set interest rates", isCorrect: false}]
        },
        {
            id: 72,
            question: "What is a constituency boundary review?",
            answer: [{id: 0, title: "A process for reviewing and changing constituency boundaries", isCorrect: true}, {id: 1, title: "A court trial after an election", isCorrect: false}, {id: 2, title: "A council tax valuation", isCorrect: false}, {id: 3, title: "A party leadership contest", isCorrect: false}]
        },
        {
            id: 73,
            question: "What is the Cabinet Office?",
            answer: [{id: 0, title: "A government department supporting the Prime Minister and Cabinet", isCorrect: true}, {id: 1, title: "A room where all MPs vote", isCorrect: false}, {id: 2, title: "The office of the Monarch only", isCorrect: false}, {id: 3, title: "A local council committee", isCorrect: false}]
        },
        {
            id: 74,
            question: "What is a government department?",
            answer: [{id: 0, title: "An organisation responsible for a specific area of government policy and administration", isCorrect: true}, {id: 1, title: "A political party branch", isCorrect: false}, {id: 2, title: "A court division only", isCorrect: false}, {id: 3, title: "A constituency office", isCorrect: false}]
        },
        {
            id: 75,
            question: "What is the Home Office mainly associated with?",
            answer: [{id: 0, title: "Immigration, policing, security, and related internal affairs", isCorrect: true}, {id: 1, title: "Setting the Bank Rate", isCorrect: false}, {id: 2, title: "Running the House of Commons chamber", isCorrect: false}, {id: 3, title: "Managing local parks", isCorrect: false}]
        },
        {
            id: 76,
            question: "What is the Foreign, Commonwealth and Development Office mainly responsible for?",
            answer: [{id: 0, title: "Foreign policy, diplomacy, and international development", isCorrect: true}, {id: 1, title: "Council tax collection", isCorrect: false}, {id: 2, title: "Local planning applications", isCorrect: false}, {id: 3, title: "Selecting parliamentary candidates", isCorrect: false}]
        },
        {
            id: 77,
            question: "What is the Treasury mainly responsible for?",
            answer: [{id: 0, title: "Economic and financial policy", isCorrect: true}, {id: 1, title: "Running elections", isCorrect: false}, {id: 2, title: "Managing the judiciary", isCorrect: false}, {id: 3, title: "Regulating TV debates only", isCorrect: false}]
        },
        {
            id: 78,
            question: "What is a quango?",
            answer: [{id: 0, title: "A semi-independent public body carrying out government-related functions", isCorrect: true}, {id: 1, title: "A type of voting system", isCorrect: false}, {id: 2, title: "A House of Lords title", isCorrect: false}, {id: 3, title: "A political party conference", isCorrect: false}]
        },
        {
            id: 79,
            question: "What is ministerial responsibility?",
            answer: [{id: 0, title: "The convention that ministers are accountable for their departments and actions", isCorrect: true}, {id: 1, title: "The rule that ministers cannot answer questions", isCorrect: false}, {id: 2, title: "The idea that ministers are appointed by local councils", isCorrect: false}, {id: 3, title: "The process of electing judges", isCorrect: false}]
        },
        {
            id: 80,
            question: "What is collective Cabinet responsibility?",
            answer: [{id: 0, title: "The convention that Cabinet ministers publicly support agreed government policy", isCorrect: true}, {id: 1, title: "The rule that every MP must join the Cabinet", isCorrect: false}, {id: 2, title: "The process for counting votes", isCorrect: false}, {id: 3, title: "A legal rule banning resignations", isCorrect: false}]
        },
        {
            id: 81,
            question: "What is a parliamentary majority?",
            answer: [{id: 0, title: "Having more seats than all opposing parties combined", isCorrect: true}, {id: 1, title: "Winning every constituency", isCorrect: false}, {id: 2, title: "Winning more than 90% of votes", isCorrect: false}, {id: 3, title: "Having a majority in the House of Lords only", isCorrect: false}]
        },
        {
            id: 82,
            question: "What is a whip in UK politics?",
            answer: [{id: 0, title: "A party official responsible for party discipline and voting organisation", isCorrect: true}, {id: 1, title: "The judge in an election court", isCorrect: false}, {id: 2, title: "The officer who runs polling stations", isCorrect: false}, {id: 3, title: "A member of the Royal Household only", isCorrect: false}]
        },
        {
            id: 83,
            question: "What does it mean for an MP to rebel?",
            answer: [{id: 0, title: "To vote against their party's official position", isCorrect: true}, {id: 1, title: "To leave the country permanently", isCorrect: false}, {id: 2, title: "To become Speaker automatically", isCorrect: false}, {id: 3, title: "To join the civil service", isCorrect: false}]
        },
        {
            id: 84,
            question: "What is a hung parliament?",
            answer: [{id: 0, title: "A Parliament where no party has an overall majority", isCorrect: true}, {id: 1, title: "A Parliament with no Speaker", isCorrect: false}, {id: 2, title: "A Parliament that cannot pass any law ever", isCorrect: false}, {id: 3, title: "A Parliament made only of independent MPs", isCorrect: false}]
        },
        {
            id: 85,
            question: "What is a green paper?",
            answer: [{id: 0, title: "A government consultation document setting out ideas for discussion", isCorrect: true}, {id: 1, title: "A final Act of Parliament", isCorrect: false}, {id: 2, title: "A ballot paper used only by Green Party voters", isCorrect: false}, {id: 3, title: "A court judgement", isCorrect: false}]
        },
        {
            id: 86,
            question: "What is a white paper?",
            answer: [{id: 0, title: "A government document setting out firm policy proposals", isCorrect: true}, {id: 1, title: "A blank ballot paper", isCorrect: false}, {id: 2, title: "A newspaper owned by Parliament", isCorrect: false}, {id: 3, title: "A local council planning notice only", isCorrect: false}]
        },
        {
            id: 87,
            question: "What is the rule of law?",
            answer: [{id: 0, title: "The principle that everyone, including government, is subject to the law", isCorrect: true}, {id: 1, title: "The idea that ministers can ignore courts", isCorrect: false}, {id: 2, title: "The rule that only judges can vote", isCorrect: false}, {id: 3, title: "The principle that laws do not need to be public", isCorrect: false}]
        },
        {
            id: 88,
            question: "What are civil liberties?",
            answer: [{id: 0, title: "Basic freedoms and protections from excessive state interference", isCorrect: true}, {id: 1, title: "Only benefits paid by government", isCorrect: false}, {id: 2, title: "Tax rules for companies", isCorrect: false}, {id: 3, title: "The rights of MPs only", isCorrect: false}]
        },
        {
            id: 89,
            question: "What is freedom of information in the UK context?",
            answer: [{id: 0, title: "A legal right to request information from many public bodies", isCorrect: true}, {id: 1, title: "A right to see another person's private bank account", isCorrect: false}, {id: 2, title: "A rule that all Cabinet meetings are televised", isCorrect: false}, {id: 3, title: "A ban on government statistics", isCorrect: false}]
        },
        {
            id: 90,
            question: "What is the Human Rights Act 1998 associated with?",
            answer: [{id: 0, title: "Incorporating rights from the European Convention on Human Rights into UK law", isCorrect: true}, {id: 1, title: "Creating the House of Commons", isCorrect: false}, {id: 2, title: "Introducing council tax", isCorrect: false}, {id: 3, title: "Establishing the Bank of England", isCorrect: false}]
        },
        {
            id: 91,
            question: "What is the Good Friday Agreement mainly associated with?",
            answer: [{id: 0, title: "The Northern Ireland peace process and power-sharing arrangements", isCorrect: true}, {id: 1, title: "The creation of the NHS", isCorrect: false}, {id: 2, title: "The introduction of VAT", isCorrect: false}, {id: 3, title: "The first televised election debate", isCorrect: false}]
        },
        {
            id: 92,
            question: "What was the 2016 UK referendum about?",
            answer: [{id: 0, title: "Whether the UK should remain in or leave the European Union", isCorrect: true}, {id: 1, title: "Whether Scotland should have a Parliament", isCorrect: false}, {id: 2, title: "Whether the House of Lords should be elected", isCorrect: false}, {id: 3, title: "Whether income tax should be abolished", isCorrect: false}]
        },
        {
            id: 93,
            question: "What does Brexit refer to?",
            answer: [{id: 0, title: "The UK's departure from the European Union", isCorrect: true}, {id: 1, title: "The creation of the Bank of England", isCorrect: false}, {id: 2, title: "The abolition of Parliament", isCorrect: false}, {id: 3, title: "The introduction of devolution", isCorrect: false}]
        },
        {
            id: 94,
            question: "What is the Barnett formula associated with?",
            answer: [{id: 0, title: "Calculating changes in public spending allocations for devolved administrations", isCorrect: true}, {id: 1, title: "Counting votes in general elections", isCorrect: false}, {id: 2, title: "Setting interest rates", isCorrect: false}, {id: 3, title: "Drawing constituency boundaries only", isCorrect: false}]
        },
        {
            id: 95,
            question: "What is fiscal policy?",
            answer: [{id: 0, title: "Government decisions on taxation and public spending", isCorrect: true}, {id: 1, title: "Court decisions on criminal sentencing", isCorrect: false}, {id: 2, title: "Rules for party leadership elections", isCorrect: false}, {id: 3, title: "Bank of England decisions on interest rates only", isCorrect: false}]
        },
        {
            id: 96,
            question: "What is monetary policy?",
            answer: [{id: 0, title: "Policy concerning interest rates and money supply", isCorrect: true}, {id: 1, title: "Government policy on schools only", isCorrect: false}, {id: 2, title: "Election campaign spending rules", isCorrect: false}, {id: 3, title: "A type of local planning policy", isCorrect: false}]
        },
        {
            id: 97,
            question: "What is a budget deficit?",
            answer: [{id: 0, title: "When government spending exceeds government revenue over a period", isCorrect: true}, {id: 1, title: "When government revenue exceeds spending", isCorrect: false}, {id: 2, title: "When no taxes are collected", isCorrect: false}, {id: 3, title: "When all MPs vote against a Bill", isCorrect: false}]
        },
        {
            id: 98,
            question: "What is a budget surplus?",
            answer: [{id: 0, title: "When government revenue exceeds government spending over a period", isCorrect: true}, {id: 1, title: "When spending exceeds revenue", isCorrect: false}, {id: 2, title: "When inflation is exactly zero", isCorrect: false}, {id: 3, title: "When no public services are funded", isCorrect: false}]
        },
        {
            id: 99,
            question: "What is political accountability?",
            answer: [{id: 0, title: "The idea that politicians and public bodies should answer for their decisions and actions", isCorrect: true}, {id: 1, title: "The right of ministers never to explain decisions", isCorrect: false}, {id: 2, title: "A system where voters cannot remove politicians", isCorrect: false}, {id: 3, title: "A rule that only courts can pass laws", isCorrect: false}]
        },
        {
            id: 100,
            question: "Why might a government choose to increase interest rates?",
            answer: [
                {id: 0, title: "To help reduce inflation", isCorrect: true},
                {id: 1, title: "To increase voter turnout", isCorrect: false},
                {id: 2, title: "To reduce the number of MPs", isCorrect: false},
                {id: 3, title: "To increase public spending automatically", isCorrect: false}
            ]
        },
        {
            id: 101,
            question: "What is the main purpose of an independent judiciary?",
            answer: [
                {id: 0, title: "To apply the law without political interference", isCorrect: true},
                {id: 1, title: "To create new taxes", isCorrect: false},
                {id: 2, title: "To write party manifestos", isCorrect: false},
                {id: 3, title: "To approve government budgets", isCorrect: false}
            ]
        },
        {
            id: 102,
            question: "Which of the following is most likely to increase government borrowing?",
            answer: [
                {id: 0, title: "Government spending more than it receives in revenue", isCorrect: true},
                {id: 1, title: "A fall in inflation", isCorrect: false},
                {id: 2, title: "A rise in voter turnout", isCorrect: false},
                {id: 3, title: "A constituency boundary review", isCorrect: false}
            ]
        },
        {
            id: 103,
            question: "What is one criticism often made of the First Past the Post voting system?",
            answer: [
                {id: 0, title: "A party can win many seats without winning most votes nationally", isCorrect: true},
                {id: 1, title: "It allows voters to rank candidates", isCorrect: false},
                {id: 2, title: "It guarantees coalition governments", isCorrect: false},
                {id: 3, title: "It prevents independent candidates standing", isCorrect: false}
            ]
        },
        {
            id: 104,
            question: "Why are select committees important?",
            answer: [
                {id: 0, title: "They help hold government departments accountable", isCorrect: true},
                {id: 1, title: "They elect the Prime Minister", isCorrect: false},
                {id: 2, title: "They approve all court decisions", isCorrect: false},
                {id: 3, title: "They appoint local councillors", isCorrect: false}
            ]
        },
        {
            id: 105,
            question: "What is the main economic purpose of competition law?",
            answer: [
                {id: 0, title: "To prevent businesses abusing excessive market power", isCorrect: true},
                {id: 1, title: "To increase income tax receipts", isCorrect: false},
                {id: 2, title: "To reduce voter turnout", isCorrect: false},
                {id: 3, title: "To determine interest rates", isCorrect: false}
            ]
        },
        {
            id: 106,
            question: "Why is freedom of the press considered important in a democracy?",
            answer: [
                {id: 0, title: "It helps scrutinise those in power and inform the public", isCorrect: true},
                {id: 1, title: "It allows newspapers to ignore the law", isCorrect: false},
                {id: 2, title: "It allows journalists to vote twice", isCorrect: false},
                {id: 3, title: "It replaces the need for Parliament", isCorrect: false}
            ]
        },
        {
            id: 107,
            question: "What is the main purpose of a written party manifesto?",
            answer: [
                {id: 0, title: "To tell voters what policies a party intends to pursue", isCorrect: true},
                {id: 1, title: "To set interest rates", isCorrect: false},
                {id: 2, title: "To appoint Cabinet ministers", isCorrect: false},
                {id: 3, title: "To determine court rulings", isCorrect: false}
            ]
        },
        {
            id: 108,
            question: "Which statement best describes the rule of law?",
            answer: [
                {id: 0, title: "Everyone is subject to the law, including government", isCorrect: true},
                {id: 1, title: "Government ministers cannot be prosecuted", isCorrect: false},
                {id: 2, title: "Only Parliament must obey the law", isCorrect: false},
                {id: 3, title: "Courts can ignore legislation", isCorrect: false}
            ]
        },
        {
            id: 109,
            question: "Why might a country choose to devolve powers to regional governments?",
            answer: [
                {id: 0, title: "To allow decisions to be made closer to the people affected", isCorrect: true},
                {id: 1, title: "To abolish national government", isCorrect: false},
                {id: 2, title: "To remove all taxation powers", isCorrect: false},
                {id: 3, title: "To prevent local elections taking place", isCorrect: false}
            ]
        },
        {
            id: 110,
            question: "What is the main purpose of an opposition party in Parliament?",
            answer: [
                {id: 0, title: "To scrutinise the government and offer alternative policies", isCorrect: true},
                {id: 1, title: "To assist the government in passing all legislation", isCorrect: false},
                {id: 2, title: "To appoint judges and civil servants", isCorrect: false},
                {id: 3, title: "To manage local councils", isCorrect: false}
            ]
        },
        {
            id: 111,
            question: "Why might a government run a budget deficit during a recession?",
            answer: [
                {id: 0, title: "To support economic activity through higher spending or lower taxes", isCorrect: true},
                {id: 1, title: "To increase inflation as much as possible", isCorrect: false},
                {id: 2, title: "To reduce the national debt immediately", isCorrect: false},
                {id: 3, title: "To strengthen the House of Lords", isCorrect: false}
            ]
        },
        {
            id: 112,
            question: "Which of the following is most likely to be a sign of a healthy democracy?",
            answer: [
                {id: 0, title: "Free elections and peaceful transfers of power", isCorrect: true},
                {id: 1, title: "Only one political party being allowed to stand", isCorrect: false},
                {id: 2, title: "Government control of all newspapers", isCorrect: false},
                {id: 3, title: "Judges being dismissed for unpopular rulings", isCorrect: false}
            ]
        },
        {
            id: 113,
            question: "Why do central banks often seek to keep inflation relatively low and stable?",
            answer: [
                {id: 0, title: "To help households and businesses plan for the future", isCorrect: true},
                {id: 1, title: "To increase unemployment", isCorrect: false},
                {id: 2, title: "To reduce voter turnout", isCorrect: false},
                {id: 3, title: "To abolish taxation", isCorrect: false}
            ]
        },
        {
            id: 114,
            question: "What is the main advantage of devolution often claimed by its supporters?",
            answer: [
                {id: 0, title: "Policies can be tailored to local needs and priorities", isCorrect: true},
                {id: 1, title: "It eliminates the need for national government", isCorrect: false},
                {id: 2, title: "It guarantees lower taxes everywhere", isCorrect: false},
                {id: 3, title: "It removes all political disagreements", isCorrect: false}
            ]
        },
        {
            id: 115,
            question: "What is the purpose of checks and balances in a political system?",
            answer: [
                {id: 0, title: "To prevent excessive concentration of power", isCorrect: true},
                {id: 1, title: "To ensure governments never change", isCorrect: false},
                {id: 2, title: "To increase the size of Parliament", isCorrect: false},
                {id: 3, title: "To prevent elections from taking place", isCorrect: false}
            ]
        },
        {
            id: 116,
            question: "Which statement best describes economic growth?",
            answer: [
                {id: 0, title: "An increase in the value of goods and services produced over time", isCorrect: true},
                {id: 1, title: "An increase in government borrowing only", isCorrect: false},
                {id: 2, title: "A rise in inflation alone", isCorrect: false},
                {id: 3, title: "An increase in the number of MPs", isCorrect: false}
            ]
        },
        {
            id: 117,
            question: "Why are independent statistics important in public debate?",
            answer: [
                {id: 0, title: "They provide evidence that can be scrutinised by everyone", isCorrect: true},
                {id: 1, title: "They guarantee political agreement", isCorrect: false},
                {id: 2, title: "They replace the need for elections", isCorrect: false},
                {id: 3, title: "They are legally binding on voters", isCorrect: false}
            ]
        },
        {
            id: 118,
            question: "What is the main purpose of a constitution, whether written or unwritten?",
            answer: [
                {id: 0, title: "To define how political power is organised and limited", isCorrect: true},
                {id: 1, title: "To decide election results", isCorrect: false},
                {id: 2, title: "To set annual tax rates", isCorrect: false},
                {id: 3, title: "To determine court verdicts", isCorrect: false}
            ]
        },
        {
            id: 119,
            question: "Why is political accountability important in a democracy?",
            answer: [
                {id: 0, title: "It allows voters and institutions to judge those exercising power", isCorrect: true},
                {id: 1, title: "It prevents governments from making decisions", isCorrect: false},
                {id: 2, title: "It guarantees every policy will succeed", isCorrect: false},
                {id: 3, title: "It removes the need for opposition parties", isCorrect: false}
            ]
        },
        {
            id: 120,
            question: "Why might economists be concerned about persistently high inflation?",
            answer: [
                {id: 0, title: "It can reduce the purchasing power of people's incomes and savings", isCorrect: true},
                {id: 1, title: "It guarantees economic growth", isCorrect: false},
                {id: 2, title: "It automatically eliminates government debt", isCorrect: false},
                {id: 3, title: "It prevents businesses from making profits", isCorrect: false}
            ]
        },
        {
            id: 121,
            question: "What is one advantage often claimed for proportional representation voting systems?",
            answer: [
                {id: 0, title: "Seats more closely reflect the share of votes cast", isCorrect: true},
                {id: 1, title: "They always produce single-party governments", isCorrect: false},
                {id: 2, title: "They eliminate political disagreement", isCorrect: false},
                {id: 3, title: "They guarantee higher voter turnout", isCorrect: false}
            ]
        },
        {
            id: 122,
            question: "Why is it important for government spending decisions to be publicly scrutinised?",
            answer: [
                {id: 0, title: "To help ensure public money is used effectively and transparently", isCorrect: true},
                {id: 1, title: "To allow judges to set tax rates", isCorrect: false},
                {id: 2, title: "To determine election results", isCorrect: false},
                {id: 3, title: "To prevent all government borrowing", isCorrect: false}
            ]
        },
        {
            id: 123,
            question: "What is the primary purpose of the civil service?",
            answer: [
                {id: 0, title: "To provide politically impartial administration and policy support", isCorrect: true},
                {id: 1, title: "To campaign for governing parties", isCorrect: false},
                {id: 2, title: "To oversee elections", isCorrect: false},
                {id: 3, title: "To pass legislation", isCorrect: false}
            ]
        },
        {
            id: 124,
            question: "Why might a government choose to increase taxes?",
            answer: [
                {id: 0, title: "To raise revenue for spending or reduce borrowing", isCorrect: true},
                {id: 1, title: "To increase the number of MPs", isCorrect: false},
                {id: 2, title: "To reduce voter registration", isCorrect: false},
                {id: 3, title: "To abolish inflation", isCorrect: false}
            ]
        },
        {
            id: 125,
            question: "What is one reason why a free press is valuable in a democracy?",
            answer: [
                {id: 0, title: "It can investigate and expose wrongdoing by those in power", isCorrect: true},
                {id: 1, title: "It allows journalists to create laws", isCorrect: false},
                {id: 2, title: "It guarantees all published information is accurate", isCorrect: false},
                {id: 3, title: "It replaces the role of Parliament", isCorrect: false}
            ]
        },
        {
            id: 126,
            question: "What is the purpose of an independent central bank?",
            answer: [
                {id: 0, title: "To make monetary policy decisions without direct political control", isCorrect: true},
                {id: 1, title: "To write government budgets", isCorrect: false},
                {id: 2, title: "To oversee general elections", isCorrect: false},
                {id: 3, title: "To appoint Cabinet ministers", isCorrect: false}
            ]
        },
        {
            id: 127,
            question: "Why might governments publish impact assessments for major policies?",
            answer: [
                {id: 0, title: "To estimate the likely effects and trade-offs of a proposal", isCorrect: true},
                {id: 1, title: "To guarantee the policy will succeed", isCorrect: false},
                {id: 2, title: "To avoid parliamentary scrutiny", isCorrect: false},
                {id: 3, title: "To replace public consultation", isCorrect: false}
            ]
        },
        {
            id: 128,
            question: "What is a common purpose of parliamentary committees taking evidence from experts?",
            answer: [
                {id: 0, title: "To improve scrutiny and inform decision-making", isCorrect: true},
                {id: 1, title: "To appoint judges", isCorrect: false},
                {id: 2, title: "To determine election boundaries", isCorrect: false},
                {id: 3, title: "To manage local councils", isCorrect: false}
            ]
        },
        {
            id: 129,
            question: "Why is it important for voters to compare information from multiple sources?",
            answer: [
                {id: 0, title: "Different sources may contain biases, omissions, or errors", isCorrect: true},
                {id: 1, title: "It guarantees everyone reaches the same conclusion", isCorrect: false},
                {id: 2, title: "It removes the need for elections", isCorrect: false},
                {id: 3, title: "It prevents politicians from campaigning", isCorrect: false}
            ]
        }
    ];
}