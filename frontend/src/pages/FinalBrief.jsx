import { useState } from "react";
import { jsPDF } from "jspdf";
import { useLocation, useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    Save,
    Sparkles,
    FileText,
    CircleHelp,
    Plus,
    Trash2,
} from "lucide-react";

const STORAGE_KEY = "briefready_final_brief";



function getInitialBrief(location) {

    // First, check for previously saved changes
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const savedBrief = JSON.parse(saved);

            return {
                ...savedBrief,
                original_project_request:
                    savedBrief.original_project_request ||
                    location.state?.original_project_request ||
                    localStorage.getItem("briefready_original_project_request") ||
                    "",
            
            confirmed_requirements: Array.isArray(savedBrief.confirmed_requirements)
    ? savedBrief.confirmed_requirements
    : [],

    deliverables_checklist: Array.isArray(savedBrief.deliverables_checklist)
    ? savedBrief.deliverables_checklist
    : [],

    deliverables_checked: Array.isArray(savedBrief.deliverables_checked)
    ? savedBrief.deliverables_checked
    : [],

unclear_requirements: Array.isArray(savedBrief.unclear_requirements)
    ? savedBrief.unclear_requirements
    : [],

missing_information: Array.isArray(savedBrief.missing_information)
    ? savedBrief.missing_information
    : [],

    clarification_questions: Array.isArray(savedBrief.clarification_questions)
        ? savedBrief.clarification_questions
        : [],

    clarification_question_priorities: Array.isArray(savedBrief.clarification_question_priorities)
    ? savedBrief.clarification_question_priorities
    : [],

    project_priorities: Array.isArray(savedBrief.project_priorities)
        ? savedBrief.project_priorities
        : [],
};
        }
    } catch (error) {
        console.error("Unable to load saved brief:", error);
    }

    // If no saved brief exists, use the new analysis
    const receivedAnalysis = location.state?.analysis;

    if (receivedAnalysis) {
    return {
        ...receivedAnalysis,
        original_project_request:
    location.state?.original_project_request ||
    localStorage.getItem("briefready_original_project_request") ||
    "",

        confirmed_requirements: Array.isArray(receivedAnalysis.confirmed_requirements)
    ? receivedAnalysis.confirmed_requirements
    : [],

    deliverables_checklist: Array.isArray(receivedAnalysis.deliverables_checklist)
    ? receivedAnalysis.deliverables_checklist
    : [],

    deliverables_checked: Array.isArray(receivedAnalysis.deliverables_checked)
    ? receivedAnalysis.deliverables_checked
    : [],

unclear_requirements: Array.isArray(receivedAnalysis.unclear_requirements)
    ? receivedAnalysis.unclear_requirements
    : [],

missing_information: Array.isArray(receivedAnalysis.missing_information)
    ? receivedAnalysis.missing_information
    : [],

        clarification_questions: Array.isArray(receivedAnalysis.clarification_questions)
            ? receivedAnalysis.clarification_questions
            : [],

        clarification_question_priorities: Array.isArray(receivedAnalysis.clarification_question_priorities)
    ? receivedAnalysis.clarification_question_priorities
    : [],

        project_priorities: Array.isArray(receivedAnalysis.project_priorities)
            ? receivedAnalysis.project_priorities
            : [],
    };
}

    return null;
}

export default function FinalBrief() {
    const location = useLocation();
    const navigate = useNavigate();

    const [brief, setBrief] = useState(() => getInitialBrief(location));


    const [saveMessage, setSaveMessage] = useState("");

    if (!brief) {
        return (
            <main className="min-h-screen bg-[#071326] px-6 py-20 text-white">
                <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#10213A] p-10 text-center">

                    <FileText size={42} className="mx-auto mb-5 text-cyan-400" />

                    <h1 className="text-3xl font-bold">
                        No Final Brief Found
                    </h1>

                    <p className="mt-4 leading-7 text-[#A8B8CC]">
                        Please analyse a website project description first
                        before creating your final brief.
                    </p>

                    <button
                        onClick={() => navigate("/analyser")}
                        className="mt-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3 font-semibold text-white transition hover:scale-105"
                    >
                        Go to Analyser
                    </button>

                </div>
            </main>
        );
    }

    const updateField = (field, value) => {
        setBrief((previous) => ({
            ...previous,
            [field]: value,
        }));

        setSaveMessage("");
    };

    const updateListItem = (field, index, value) => {
    const updatedList = [...brief[field]];

    if (
        (field === "confirmed_requirements" ||
         field === "unclear_requirements") &&
        typeof updatedList[index] === "object"
    ) {
        updatedList[index] = {
            ...updatedList[index],
            requirement: value,
        };
    } else {
        updatedList[index] = value;
    }

    updateField(field, updatedList);
};

    const toggleDeliverable = (index) => {
    const updatedChecked = [...(brief.deliverables_checked || [])];

    updatedChecked[index] = !updatedChecked[index];

    updateField("deliverables_checked", updatedChecked);
};

    const addListItem = (field) => {
    const newItem =
        field === "confirmed_requirements" ||
        field === "unclear_requirements"
            ? { requirement: "", source_phrase: "" }
            : "";

    updateField(field, [...brief[field], newItem]);
};

    const removeListItem = (field, index) => {
        const updatedList = brief[field].filter(
            (_, itemIndex) => itemIndex !== index
        );

        updateField(field, updatedList);
    };

    // Clarification Question Priorities

const updateQuestionPriority = (index, value) => {
    const updatedPriorities = [...(brief.clarification_question_priorities || [])];

    updatedPriorities[index] = value;

    updateField("clarification_question_priorities", updatedPriorities);
};

const addQuestion = () => {
    updateField("clarification_questions", [
        ...brief.clarification_questions,
        "",
    ]);

    updateField("clarification_question_priorities", [
        ...(brief.clarification_question_priorities || []),
        "Medium",
    ]);
};

const removeQuestion = (index) => {
    updateField(
        "clarification_questions",
        brief.clarification_questions.filter((_, i) => i !== index)
    );

    updateField(
        "clarification_question_priorities",
        (brief.clarification_question_priorities || []).filter(
            (_, i) => i !== index
        )
    );
};

const copyQuestions = async () => {
    const questionsText = brief.clarification_questions
        .map((question, index) => {
            const priority =
                brief.clarification_question_priorities?.[index] || "Medium";

            return `${index + 1}. [${priority}] ${question}`;
        })
        .join("\n");

    try {
        await navigator.clipboard.writeText(questionsText);
        setSaveMessage("Clarification questions copied successfully!");
    } catch (error) {
        console.error("Unable to copy questions:", error);
        setSaveMessage("Unable to copy questions.");
    }
};

// Copy Complete Project Brief

const copyBrief = async () => {

    const briefText = `
BRIEFREADY - FINAL PROJECT BRIEF

PROJECT OVERVIEW
${brief.project_overview || "Not provided."}


ORIGINAL PROJECT REQUEST
${brief.original_project_request || "Not provided."}

CONFIRMED REQUIREMENTS
${brief.confirmed_requirements.map((item, index) =>
    `${index + 1}. ${typeof item === "string" ? item : item.requirement}`
).join("\n") || "None provided."}


DELIVERABLES CHECKLIST
${brief.deliverables_checklist.map((item, index) =>
    `${brief.deliverables_checked?.[index] ? "[Completed]" : "[ ]"} ${item}`
).join("\n") || "None provided."}


UNCLEAR REQUIREMENTS
${brief.unclear_requirements.map((item, index) =>
    `${index + 1}. ${typeof item === "string" ? item : item.requirement} - To be confirmed`
).join("\n") || "None provided."}


MISSING INFORMATION
${brief.missing_information.map((item, index) =>
    `${index + 1}. ${item} - To be confirmed`
).join("\n") || "None provided."}


CLIENT CLARIFICATION QUESTIONS
${brief.clarification_questions.map((question, index) =>
    `${index + 1}. [${brief.clarification_question_priorities?.[index] || "Medium"}] ${question}`
).join("\n") || "None provided."}


PROJECT PRIORITIES
${brief.project_priorities.map((priority, index) =>
    `${index + 1}. [${priority.level}] ${priority.description}`
).join("\n") || "None provided."}
`;

    try {
        await navigator.clipboard.writeText(briefText.trim());
        setSaveMessage("Complete project brief copied successfully!");
    } catch (error) {
        console.error("Unable to copy brief:", error);
        setSaveMessage("Unable to copy project brief.");
    }
};

    // Project Priorities

const addPriority = () => {
    updateField("project_priorities", [
        ...brief.project_priorities,
        {
            description: "",
            level: "Medium",
        },
    ]);
};

const updatePriority = (index, field, value) => {
    const updatedPriorities = [...brief.project_priorities];

    updatedPriorities[index] = {
        ...updatedPriorities[index],
        [field]: value,
    };

    updateField("project_priorities", updatedPriorities);
};

const removePriority = (index) => {
    const updatedPriorities = brief.project_priorities.filter(
        (_, itemIndex) => itemIndex !== index
    );

    updateField("project_priorities", updatedPriorities);
};

    const saveBrief = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(brief));

        setSaveMessage("Your changes have been saved successfully!");
    } catch (error) {
        console.error("Unable to save brief:", error);
        setSaveMessage("Unable to save your changes. Please try again.");
    }
};

    const exportPDF = () => {
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const margin = 20;
    const contentWidth = pageWidth - margin * 2;

    const navy = [20, 43, 74];
    const blue = [37, 99, 235];
    const lightBlue = [239, 246, 255];
    const textColor = [45, 55, 72];
    const muted = [100, 116, 139];
    const border = [226, 232, 240];

    let y = 20;

    // First-page professional banner
    doc.setFillColor(...navy);
    doc.rect(0, 0, pageWidth, 52, "F");

    doc.setFillColor(...blue);
    doc.rect(0, 50, pageWidth, 2, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(147, 197, 253);
    doc.text("BRIEFREADY", margin, 17);

    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text("Final Website Project Brief", margin, 32);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(219, 234, 254);
    doc.text(
        "A structured overview of your website requirements",
        margin,
        41
    );

    y = 67;

    // Add a header when a new page is created
    const addPageHeader = () => {
        doc.addPage();

        doc.setFillColor(...navy);
        doc.rect(0, 0, pageWidth, 17, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(255, 255, 255);
        doc.text("BRIEFREADY", margin, 11);

        doc.setFont("helvetica", "normal");
        doc.setTextColor(219, 234, 254);
        doc.text("Final Website Project Brief", pageWidth - margin, 11, {
            align: "right",
        });

        y = 29;
    };

    // Check available page space
    const checkPageSpace = (height) => {
        if (y + height > pageHeight - 22) {
            addPageHeader();
        }
    };

    // Section heading design
    const addHeading = (title) => {
        checkPageSpace(17);

        doc.setFillColor(...lightBlue);
        doc.roundedRect(
            margin,
            y - 5,
            contentWidth,
            12,
            2,
            2,
            "F"
        );

        doc.setFillColor(...blue);
        doc.roundedRect(
            margin,
            y - 5,
            2,
            12,
            1,
            1,
            "F"
        );

        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(...navy);

        doc.text(title, margin + 7, y + 3);

        y += 15;
    };

    // Paragraph design with automatic page breaks
    const addParagraph = (text) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(...textColor);

        const cleanText = String(text || "Not provided.")
    .replace(/\u2011/g, "-")
    .replace(/\u00A0/g, " ");

const lines = doc.splitTextToSize(
    cleanText,
    contentWidth - 5
);

        lines.forEach((line) => {
    checkPageSpace(7);

    doc.setCharSpace(0);
    doc.text(line, margin + 3, y);

    y += 5.5;
});

        y += 4;
    };

    // Section 1
    addHeading("1. Project Overview");
    addParagraph(brief.project_overview);

    // Section 2
    addHeading("2. Original Project Request");
    addParagraph(brief.original_project_request);

    // Section 3
    addHeading("3. Confirmed Requirements");

    const confirmedRequirements = Array.isArray(brief.confirmed_requirements)
        ? brief.confirmed_requirements
        : [];

    if (confirmedRequirements.length === 0) {
        addParagraph("No confirmed requirements available.");
    } else {
        confirmedRequirements.forEach((item, index) => {
            const requirement =
                typeof item === "string" ? item : item.requirement;

            addParagraph(`${index + 1}. ${requirement}`);
        });
    }

    // Section 4
    addHeading("4. Deliverables Checklist");

    const deliverables = Array.isArray(brief.deliverables_checklist)
        ? brief.deliverables_checklist
        : [];

    if (deliverables.length === 0) {
        addParagraph("No deliverables available.");
    } else {
        deliverables.forEach((item, index) => {
            const completed = brief.deliverables_checked?.[index];

            const status = completed ? "[COMPLETED]" : "[PENDING]";

            addParagraph(`${status}  ${item}`);
        });
    }

    // Section 5
    addHeading("5. Unclear Requirements");

    const unclearRequirements = Array.isArray(brief.unclear_requirements)
        ? brief.unclear_requirements
        : [];

    if (unclearRequirements.length === 0) {
        addParagraph("No unclear requirements.");
    } else {
        unclearRequirements.forEach((item, index) => {
            const requirement =
                typeof item === "string" ? item : item.requirement;

            addParagraph(
                `${index + 1}. ${requirement} - To be confirmed`
            );
        });
    }

    // Section 6
    addHeading("6. Missing Information");

    const missingInformation = Array.isArray(brief.missing_information)
        ? brief.missing_information
        : [];

    if (missingInformation.length === 0) {
        addParagraph("No missing information.");
    } else {
        missingInformation.forEach((item, index) => {
            addParagraph(
                `${index + 1}. ${item} - To be confirmed`
            );
        });
    }

    // Section 7
    addHeading("7. Client Clarification Questions");

    const clarificationQuestions = Array.isArray(brief.clarification_questions)
        ? brief.clarification_questions
        : [];

    if (clarificationQuestions.length === 0) {
        addParagraph("No clarification questions available.");
    } else {
        clarificationQuestions.forEach((question, index) => {
            const priority =
                brief.clarification_question_priorities?.[index] || "Medium";

            addParagraph(
                `${index + 1}. [${priority.toUpperCase()} PRIORITY] ${question}`
            );
        });
    }

    // Section 8
    addHeading("8. Project Priorities");

    const projectPriorities = Array.isArray(brief.project_priorities)
        ? brief.project_priorities
        : [];

    if (projectPriorities.length === 0) {
        addParagraph("No project priorities added.");
    } else {
        projectPriorities.forEach((priority, index) => {
            addParagraph(
                `${index + 1}. [${priority.level}] ${priority.description}`
            );
        });
    }

    // Add professional footer and page numbers
    const totalPages = doc.internal.getNumberOfPages();

    for (let page = 1; page <= totalPages; page++) {
        doc.setPage(page);

        doc.setDrawColor(...border);
        doc.line(
            margin,
            pageHeight - 16,
            pageWidth - margin,
            pageHeight - 16
        );

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...muted);

        doc.text(
            "BriefReady | Website Project Requirements",
            margin,
            pageHeight - 10
        );

        doc.text(
            `Page ${page} of ${totalPages}`,
            pageWidth - margin,
            pageHeight - 10,
            { align: "right" }
        );
    }

    // Download PDF
    doc.save("BriefReady-Final-Project-Brief.pdf");
};

    
    return (
        <main className="min-h-screen bg-[#071326] px-5 py-12 text-white sm:px-8">

            <div className="mx-auto max-w-5xl">

                {/* Back Button */}

                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 inline-flex items-center gap-2 text-sm text-[#A8B8CC] transition hover:text-cyan-400"
                >
                    <ArrowLeft size={18} />
                    Back to Analysis Results
                </button>


                {/* Page Heading */}

                <section className="mb-10">

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
                        <Sparkles size={16} />
                        Your Project Workspace
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Your Final{" "}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            Project Brief
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl leading-7 text-[#A8B8CC]">
                        Review your AI-generated website requirements,
                        make changes, and prepare a clear project brief
                        before moving forward.
                    </p>

                </section>

                                {/* Project Overview */}

                <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#10213A]/80 p-6 sm:p-8">

                    <div className="mb-5">
                        <h2 className="text-xl font-semibold">
                            Project Overview
                        </h2>

                        <p className="mt-2 text-sm text-[#8FA3BC]">
                            A summary of your website project based on your original request.
                            You can edit this description.
                        </p>
                    </div>

                    <textarea
                        value={brief.project_overview || ""}
                        onChange={(event) =>
                            updateField("project_overview", event.target.value)
                        }
                        rows={5}
                        placeholder="Your project overview will appear here..."
                        className="w-full rounded-xl border border-white/10 bg-[#071326] p-4 leading-7 text-white outline-none transition focus:border-cyan-400"
                    />

                </section>

                                {/* Original Project Request */}

                <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#10213A]/80 p-6 sm:p-8">

                    <div className="mb-5">
                        <h2 className="text-xl font-semibold">
                            Original Project Request
                        </h2>

                        <p className="mt-2 text-sm text-[#8FA3BC]">
                            The exact description originally submitted by the client.
                            Keep this as a reference when reviewing your final brief.
                        </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#071326] p-5">

                        <p className="whitespace-pre-wrap text-sm leading-7 text-[#D5E1EF]">
                            {brief.original_project_request || "Original project request not available."}
                        </p>

                    </div>

                </section>

                                {/* Confirmed Requirements */}

                <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#10213A]/80 p-6 sm:p-8">

                    <div className="mb-6">
                        <h2 className="text-xl font-semibold">
                            Confirmed Requirements
                        </h2>

                        <p className="mt-2 text-sm text-[#8FA3BC]">
                            Requirements explicitly mentioned by the client.
                            You can review and edit them below.
                        </p>
                    </div>

                    <div className="space-y-3">

                        {brief.confirmed_requirements.map((requirement, index) => (

                            <div
                                key={index}
                                className="flex items-start gap-3"
                            >

                                <textarea
                                   value={typeof requirement === "string" ? requirement : requirement.requirement}
                                    onChange={(event) =>
                                        updateListItem(
                                            "confirmed_requirements",
                                            index,
                                            event.target.value
                                        )
                                    }
                                    rows={2}
                                    className="min-h-[65px] flex-1 resize-y rounded-xl border border-white/[0.08] bg-[#09182D] p-4 text-sm leading-6 text-[#D5E1EF] outline-none focus:border-cyan-400/50"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        removeListItem("confirmed_requirements", index)
                                    }
                                    aria-label="Remove requirement"
                                    className="rounded-xl border border-white/10 p-3 text-[#8FA3BC] transition hover:text-rose-400"
                                >
                                    <Trash2 size={17} />
                                </button>

                            </div>

                        ))}

                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            addListItem("confirmed_requirements")
                        }
                        className="mt-5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                    >
                        <Plus size={17} />
                        Add Requirement
                    </button>

                </section>

                                {/* Deliverables Checklist */}

                <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#10213A]/80 p-6 sm:p-8">

                    <div className="mb-6">
                        <h2 className="text-xl font-semibold">
                            Deliverables Checklist
                        </h2>

                        <p className="mt-2 text-sm text-[#8FA3BC]">
                            A checklist of deliverables based only on confirmed requirements.
                            Tick each item when completed.
                        </p>
                    </div>

                    <div className="space-y-4">

                        {brief.deliverables_checklist.map((item, index) => (

                            <div
                                key={index}
                                className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#09182D] p-4"
                            >

                                <input
                                    type="checkbox"
                                    checked={Boolean(brief.deliverables_checked?.[index])}
                                    onChange={() => toggleDeliverable(index)}
                                    className="mt-2 h-5 w-5 cursor-pointer accent-cyan-400"
                                />

                                <textarea
                                    value={item}
                                    onChange={(event) =>
                                        updateListItem(
                                            "deliverables_checklist",
                                            index,
                                            event.target.value
                                        )
                                    }
                                    rows={2}
                                    className="min-h-[50px] flex-1 resize-y bg-transparent text-sm leading-6 text-[#D5E1EF] outline-none focus:text-white"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        removeListItem("deliverables_checklist", index)
                                    }
                                    aria-label="Remove deliverable"
                                    className="rounded-xl border border-white/10 p-3 text-[#8FA3BC] transition hover:text-rose-400"
                                >
                                    <Trash2 size={17} />
                                </button>

                            </div>

                        ))}

                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            addListItem("deliverables_checklist")
                        }
                        className="mt-5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                    >
                        <Plus size={17} />
                        Add Deliverable
                    </button>

                </section>

                                {/* Unresolved Requirements */}

                <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#10213A]/80 p-6 sm:p-8">

                    <div className="mb-6">
                        <h2 className="text-xl font-semibold">
                            Unresolved Requirements
                        </h2>

                        <p className="mt-2 text-sm text-[#8FA3BC]">
                            Requirements that need further clarification before the project can be finalised.
                        </p>
                    </div>

                    {/* Unclear Requirements */}

                    <div className="mb-8">

                        <h3 className="mb-3 text-lg font-semibold text-cyan-300">
                            Unclear Requirements
                        </h3>

                        <p className="mb-4 text-sm text-[#8FA3BC]">
                            Requirements mentioned by the client but lacking specific details.
                        </p>

                        <div className="space-y-3">

                            {brief.unclear_requirements.map((item, index) => (

                                <div
                                    key={index}
                                    className="rounded-xl border border-white/[0.08] bg-[#09182D] p-4"
                                >

                                    <div className="mb-3 flex items-center justify-between gap-3">

                                        <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                                            To be confirmed
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeListItem("unclear_requirements", index)
                                            }
                                            aria-label="Remove unclear requirement"
                                            className="text-[#8FA3BC] transition hover:text-rose-400"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>

                                    <textarea
                                        value={typeof item === "string" ? item : item.requirement}
                                        onChange={(event) =>
                                            updateListItem(
                                                "unclear_requirements",
                                                index,
                                                event.target.value
                                            )
                                        }
                                        rows={2}
                                        className="w-full resize-y bg-transparent text-sm leading-6 text-[#D5E1EF] outline-none focus:text-white"
                                    />

                                </div>

                            ))}

                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                addListItem("unclear_requirements")
                            }
                            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                        >
                            <Plus size={17} />
                            Add Unclear Requirement
                        </button>

                    </div>

                    {/* Missing Information */}

                    <div>

                        <h3 className="mb-3 text-lg font-semibold text-cyan-300">
                            Missing Information
                        </h3>

                        <p className="mb-4 text-sm text-[#8FA3BC]">
                            Important project decisions or details not provided by the client.
                        </p>

                        <div className="space-y-3">

                            {brief.missing_information.map((item, index) => (

                                <div
                                    key={index}
                                    className="rounded-xl border border-white/[0.08] bg-[#09182D] p-4"
                                >

                                    <div className="mb-3 flex items-center justify-between gap-3">

                                        <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                                            To be confirmed
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeListItem("missing_information", index)
                                            }
                                            aria-label="Remove missing information"
                                            className="text-[#8FA3BC] transition hover:text-rose-400"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>

                                    <textarea
                                        value={item}
                                        onChange={(event) =>
                                            updateListItem(
                                                "missing_information",
                                                index,
                                                event.target.value
                                            )
                                        }
                                        rows={2}
                                        className="w-full resize-y bg-transparent text-sm leading-6 text-[#D5E1EF] outline-none focus:text-white"
                                    />

                                </div>

                            ))}

                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                addListItem("missing_information")
                            }
                            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                        >
                            <Plus size={17} />
                            Add Missing Information
                        </button>

                    </div>

                </section>

                                {/* Clarification Questions */}

                <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#10213A]/80 p-6 sm:p-8">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-amber-400/10 p-3 text-amber-300">
                                <CircleHelp size={22} />
                            </div>

                            <div>
                                <h2 className="text-xl font-semibold">
                                    Client Clarification Questions
                                </h2>

                                <p className="mt-1 text-sm text-[#8FA3BC]">
                                    Questions that can help finalise your project requirements.
                                </p>
                            </div>

                        </div>

                        <button
                            type="button"
                            onClick={copyQuestions}
                            className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                        >
                            Copy Questions
                        </button>

                    </div>

                    <div className="space-y-4">

                        {brief.clarification_questions.map((question, index) => (

                            <div
                                key={index}
                                className="rounded-xl border border-white/[0.08] bg-[#09182D] p-4"
                            >

                                <div className="mb-3 flex items-center justify-between gap-3">

                                    <label className="text-sm font-medium text-[#A8B8CC]">
                                        Question {index + 1}
                                    </label>

                                    <button
                                        type="button"
                                        onClick={() => removeQuestion(index)}
                                        aria-label="Remove question"
                                        className="rounded-xl border border-white/10 p-2 text-[#8FA3BC] transition hover:text-rose-400"
                                    >
                                        <Trash2 size={17} />
                                    </button>

                                </div>

                                <textarea
                                    value={question}
                                    onChange={(event) =>
                                        updateListItem(
                                            "clarification_questions",
                                            index,
                                            event.target.value
                                        )
                                    }
                                    rows={2}
                                    className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#10213A] p-4 text-sm leading-6 text-[#D5E1EF] outline-none focus:border-cyan-400/50"
                                />

                                <div className="mt-3 flex items-center gap-3">

                                    <label className="text-sm text-[#8FA3BC]">
                                        Priority:
                                    </label>

                                    <select
                                        value={
                                            brief.clarification_question_priorities?.[index] || "Medium"
                                        }
                                        onChange={(event) =>
                                            updateQuestionPriority(index, event.target.value)
                                        }
                                        className="rounded-lg border border-white/10 bg-[#10213A] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                                    >
                                        <option value="High">High</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Low">Low</option>
                                    </select>

                                </div>

                            </div>

                        ))}

                    </div>

                    <button
                        type="button"
                        onClick={addQuestion}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                    >
                        <Plus size={17} />
                        Add Question
                    </button>

                </section>
            
            {/* Project Priorities */}

<section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#10213A]/80 p-6 sm:p-8">

    <div className="mb-6">
        <h2 className="text-xl font-semibold">
            Project Priorities
        </h2>

        <p className="mt-2 text-sm text-[#8FA3BC]">
            Add the most important goals and requirements for your website project.
        </p>
    </div>

    <div className="space-y-4">

        {brief.project_priorities.map((priority, index) => (

            <div
                key={index}
                className="rounded-2xl border border-white/[0.08] bg-[#09182D] p-4"
            >

                <div className="flex flex-col gap-3 sm:flex-row">

                    <textarea
                        value={priority.description}
                        onChange={(event) =>
                            updatePriority(index, "description", event.target.value)
                        }
                        placeholder="Describe a project priority..."
                        rows={2}
                        className="min-h-[65px] flex-1 resize-y rounded-xl border border-white/[0.08] bg-[#10213A] p-4 text-sm leading-6 text-[#D5E1EF] outline-none focus:border-cyan-400/50"
                    />

                    <div className="flex items-center gap-3">

                        <select
                            value={priority.level}
                            onChange={(event) =>
                                updatePriority(index, "level", event.target.value)
                            }
                            className="rounded-xl border border-white/10 bg-[#10213A] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50"
                        >
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>

                        <button
                            type="button"
                            onClick={() => removePriority(index)}
                            aria-label="Remove priority"
                            className="rounded-xl border border-white/10 p-3 text-[#8FA3BC] transition hover:text-rose-400"
                        >
                            <Trash2 size={17} />
                        </button>

                    </div>

                </div>

            </div>

        ))}

    </div>

    <button
        type="button"
        onClick={addPriority}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
    >
        <Plus size={17} />
        Add Priority
    </button>

</section>

                {/* Save Section */}

                <section className="mt-8 rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 p-6 sm:p-8">

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <h2 className="text-xl font-semibold">
                                Ready to save your brief?
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-[#A8B8CC]">
                                Save your changes to keep your edited project brief in this browser.
                            </p>
                        </div>


                        <div className="flex flex-wrap gap-3">

    <button
        type="button"
        onClick={exportPDF}
        className="inline-flex items-center justify-center gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-6 py-4 font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
    >
        <FileText size={19} />
        Export as PDF
    </button>

<button
    type="button"
    onClick={copyBrief}
    className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
>
    <FileText size={19} />
    Copy Brief
</button>

    <button
        type="button"
        onClick={saveBrief}
        className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-500/10 transition hover:scale-105"
    >
        <Save size={19} />
        Save Changes
    </button>

</div>

                    </div>


                    {saveMessage && (
                        <p className="mt-5 text-sm font-medium text-cyan-300">
                            {saveMessage}
                        </p>
                    )}

                </section>

            </div>

        </main>
    );
}