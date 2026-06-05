#!/usr/bin/env python3
"""Builds the internal competitive field brief (.docx)."""
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

INK = RGBColor(0x1a, 0x22, 0x30)
ACCENT = RGBColor(0x0b, 0x5c, 0xab)
MUTED = RGBColor(0x5b, 0x66, 0x75)
ALERT = RGBColor(0x9a, 0x1c, 0x1c)
WIN = RGBColor(0x0b, 0x7a, 0x4b)

doc = Document()

# base style
base = doc.styles["Normal"]
base.font.name = "Calibri"
base.font.size = Pt(10.5)
base.font.color.rgb = INK

def shade(paragraph, hexfill):
    pPr = paragraph._p.get_or_add_pPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:fill"), hexfill)
    pPr.append(shd)

def banner(text, fill, color):
    p = doc.add_paragraph()
    shade(p, fill)
    r = p.add_run(text)
    r.bold = True
    r.font.size = Pt(11)
    r.font.color.rgb = color
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(6)
    return p

def h1(text):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.bold = True
    r.font.size = Pt(15)
    r.font.color.rgb = INK
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(2)
    # bottom border
    pPr = p._p.get_or_add_pPr()
    pbdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), "8")
    bottom.set(qn("w:space"), "2")
    bottom.set(qn("w:color"), "1a2230")
    pbdr.append(bottom)
    pPr.append(pbdr)
    return p

def h2(text, color=ACCENT):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.bold = True
    r.font.size = Pt(12)
    r.font.color.rgb = color
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(1)
    return p

def body(text, italic=False, color=INK, space_after=4):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.italic = italic
    r.font.color.rgb = color
    p.paragraph_format.space_after = Pt(space_after)
    return p

def bullet(text, lead=None, level=0):
    p = doc.add_paragraph(style="List Bullet")
    if level:
        p.paragraph_format.left_indent = Inches(0.5 + 0.25*level)
    if lead:
        r = p.add_run(lead)
        r.bold = True
    p.add_run(text)
    p.paragraph_format.space_after = Pt(2)
    return p

def micro_label(label, fill, color):
    """Small coloured sub-label line used inside a test block."""
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(1)
    r = p.add_run("  " + label + "  ")
    r.bold = True
    r.font.size = Pt(9.5)
    r.font.color.rgb = RGBColor(0xff, 0xff, 0xff)
    shade(p, fill)
    return p

# ---------------------------------------------------------------- header
title = doc.add_paragraph()
tr = title.add_run("Competitive Field Brief")
tr.bold = True
tr.font.size = Pt(20)
tr.font.color.rgb = INK
title.paragraph_format.space_after = Pt(0)

sub = doc.add_paragraph()
sr = sub.add_run("Cisco Secure Access  vs  Palo Alto Prisma Access — SSE / SASE evaluation")
sr.font.size = Pt(11.5)
sr.font.color.rgb = MUTED
sub.paragraph_format.space_after = Pt(4)

banner("INTERNAL USE ONLY  —  COMPETITIVE ENABLEMENT  —  NOT FOR CUSTOMER DISTRIBUTION", "fce8e8", ALERT)

body("Companion to the customer-facing one-page scorecard. The scorecard carries the weighted dimensions and the live scoring. This brief carries the play the structural argument and the test choreography behind those scores. Keep every code-revision and roadmap caveat in this document only.", italic=True, color=MUTED, space_after=6)

# ---------------------------------------------------------------- the play
h1("The play")

h2("Situation")
bullet("runs an established SD-WAN fabric at the branch edge and a cloud DNS-security on-ramp for users today.", lead="The customer already ")
bullet("compare a security-cloud platform against the incumbent on-ramps it already operates not against a greenfield slate.", lead="The evaluation should ")
bullet("frames the decision in the customer's terms: keep the on-ramps you already run and evolve the security cloud behind them or re-home both on-ramps onto a second vendor's plane.", lead="The winning narrative ")

h2("Core thesis")
bullet("The customer owns both on-ramps already — the SD-WAN edge and the cloud DNS-security tier. One path keeps those on-ramps and grows the security services behind them. The other path keeps the SD-WAN edge but hands traffic across a vendor boundary into a separate security cloud.")
bullet("Lead with customer outcomes — fewer moving parts at the branch faster destination-level enforcement one path to follow when something breaks.")
bullet("Let the incumbent footprint do the work. Where the customer already runs the on-ramp the competing platform has to stand one up alongside it.")

h2("What we are NOT claiming")
bullet("that the competitor cannot tunnel from this SD-WAN fabric. It can over standards-based IPsec. The separation is about who orchestrates and who owns the path end to end not whether a tunnel can be built.", lead="We are not claiming ")
bullet("a head-to-head on raw inline inspection or threat-prevention pedigree. Concede that ground gracefully and pull the evaluation back to the dimensions where the incumbent footprint produces measurable separation.", lead="We are not picking ")

# ---------------------------------------------------------------- structural point
h1("The structural point: native on-ramp vs third-party handoff")

h2("State it concretely")
bullet("With the incumbent-aligned platform the SD-WAN edge and the security cloud sit under one vendor and one support contract. Branch on-ramps are provisioned from the same management plane the customer already uses for the fabric.")
bullet("With the competing platform the SD-WAN edge stays with the current vendor and the security cloud is a second vendor. The link between them is a standards-based IPsec handoff.")
bullet("That IPsec handoff is a two-vendor seam during incident triage. When a branch tunnel flaps or path quality degrades the customer opens the question on two sides of a vendor boundary at once — the fabric side and the security-cloud side — and has to prove which side owns it before anyone fixes it.")

h2("Why the seam matters to the customer not to us")
bullet("the time between a branch going dark and a clear owner picking it up. A single support boundary collapses that to one queue. A two-vendor seam adds a triage step before work starts.", lead="The cost the customer feels is ")
bullet("the operational shape of the day not a slide. Frame it as how a 2 a.m. branch outage actually gets worked.", lead="This is ")

body("SME validation — confirm the current degree of native orchestration on each side. The competitor's SSE can be driven from this SD-WAN fabric's manager through an automated-tunnel integration so do not assert that competitor tunnels are manual. Anchor the contrast on the support boundary and single management plane not on tunnel automation. Validate the exact provisioning workflow and which console owns it before demoing.", italic=True, color=ALERT)

# ---------------------------------------------------------------- tests
h1("Test recommendations")
body("Each test is built to be run live in the customer's environment. Prove it on the floor or flag it for SME — do not assert it from a slide. Format per test: Test design / Why it favors us / Trap to set / SME validation.", italic=True, color=MUTED, space_after=6)

tests = [
    {
        "name": "Test 1 — Branch on-ramp provisioning from the fabric the customer already runs",
        "design": [
            "Stand up a new branch on-ramp to the security cloud and time it from the management plane the customer already operates the SD-WAN fabric from.",
            "Run the same exercise for both platforms from the same starting fabric.",
            "Capture the number of consoles touched and the number of support contracts in scope for the finished path.",
        ],
        "favors": [
            "the on-ramp is grown from the console the customer already lives in — fewer net-new surfaces to learn and own.",
            "the path ends inside one vendor and one support boundary.",
        ],
        "favors_lead": ["On the incumbent-aligned side ", "On the incumbent-aligned side "],
        "trap": [
            "Ask the customer to count the consoles and the support contracts the finished path crosses — let them say two out loud.",
            "Ask who they call first when this exact tunnel flaps at 2 a.m.",
        ],
        "sme": [
            "Confirm the current automated-tunnel workflow and which console owns provisioning on each side — the competitor offers a fabric-driven tunnel integration so do not stage this as manual-vs-automated.",
            "Validate that the finished competitor path is genuinely two support boundaries in this customer's contract structure.",
        ],
    },
    {
        "name": "Test 2 — DNS-layer enforcement before the session is built",
        "design": [
            "Request a known-bad and a newly-seen destination from a branch user and a roaming user.",
            "Observe where each platform makes the block — at resolution time or after a session is established and inspected.",
            "Show the request-level log and the category and risk context attached to the decision.",
        ],
        "favors": [
            "resolve-time enforcement stops a class of destinations before any session exists which the customer already relies on from the incumbent on-ramp.",
            "the DNS-security tier is the same lineage the customer runs today so this is an evolution of a control they trust not a new bolt-on.",
        ],
        "favors_lead": ["", ""],
        "trap": [
            "Pick a freshly-categorized or newly-registered destination so the difference between resolve-time blocking and post-connection inspection is visible not theoretical.",
            "Ask to see the decision at the request level for the roaming user not just the branch user.",
        ],
        "sme": [
            "Confirm current DNS-layer enforcement scope and roaming coverage on both platforms — do not quote resolver-footprint or efficacy figures live unless they are produced from the customer's own tenant.",
            "Validate how the competitor handles resolve-time control today versus inline-only inspection.",
        ],
    },
    {
        "name": "Test 3 — Private-application access without lateral exposure (clientless ZTNA)",
        "design": [
            "Publish one internal web app and reach it from an unmanaged browser with no client installed.",
            "Confirm the user reaches only the published app and cannot see or sweep the rest of the subnet.",
            "Repeat with a client-based flow for a thick app and compare the enrollment effort.",
        ],
        "favors": [
            "least-privilege reach to a single app with a clientless option keeps unmanaged and third-party users off a broad network path.",
            "the private-access tier and the on-ramp share one policy surface.",
        ],
        "favors_lead": ["", ""],
        "trap": [
            "After reaching the app attempt to reach a neighbouring host on the same subnet — make the absence of lateral reach the visible result.",
            "Insist the clientless case run from a genuinely unmanaged device so enrollment friction is part of the comparison.",
        ],
        "sme": [
            "Confirm current clientless and client-based ZTNA coverage on both platforms including which app types each supports without a client.",
            "Validate whether the competitor flow under test requires its endpoint agent for the same outcome and call that out honestly.",
        ],
    },
    {
        "name": "Test 4 — End-to-end experience assurance across the path",
        "design": [
            "Pick a SaaS app the business depends on and degrade or simply observe the path from a branch and a remote user.",
            "Ask each platform to show the full path — endpoint through the on-ramp across the internet middle-mile to the app front door.",
            "Identify where a fault sits and whether the view crosses the vendor seam.",
        ],
        "favors": [
            "experience assurance that spans the internet and SaaS legs — not only the inside of the tunnel — tells the operator which leg owns a slowdown.",
            "the assurance view and the security path come from one estate the customer is already extending.",
        ],
        "favors_lead": ["", ""],
        "trap": [
            "Force the question of the middle-mile and the app front door not just the on-ramp — ask to see the hop where the fault actually sits.",
            "Use the word experience assurance throughout — frame it as which leg owns the slowdown not as raw observability.",
        ],
        "sme": [
            "Confirm current experience-assurance scope on each platform — endpoint reach internet-path visibility and SaaS front-door coverage — and whether any of it is a separate add-on.",
            "Validate the competitor's digital-experience coverage and where its view ends before claiming a gap.",
        ],
    },
    {
        "name": "Test 5 — Incident triage across the support boundary",
        "design": [
            "Break a branch on-ramp deliberately — drop the tunnel or degrade the path — and walk the triage from first symptom to owner.",
            "Track how many vendors and consoles the operator touches before the fault has a clear owner.",
            "Run the identical fault on both platforms from the same fabric.",
        ],
        "favors": [
            "a single support boundary collapses triage to one queue and one owner.",
            "the same plane that runs the fabric shows the on-ramp state so the operator starts where they already work.",
        ],
        "favors_lead": ["On the incumbent-aligned side ", "On the incumbent-aligned side "],
        "trap": [
            "Make the operator narrate who they call first — the two-vendor seam shows up as a triage step before any fix starts.",
            "Time from symptom to owner not time to resolution so the seam itself is what gets measured.",
        ],
        "sme": [
            "Confirm the customer's actual support contracts on each side so the two-vendor seam is real for this account not generic.",
            "Validate there is no co-support or single-pane arrangement already in place that would soften the seam.",
        ],
    },
    {
        "name": "Test 6 — Evolution in place from the existing DNS-security estate",
        "design": [
            "Take a live policy set from the customer's current DNS-security on-ramp and carry it forward onto the evolved security cloud.",
            "Confirm existing policy intent identities and reporting carry forward rather than being rebuilt.",
            "Contrast with the effort to recreate the equivalent posture from scratch on the competing platform.",
        ],
        "favors": [
            "the current on-ramp is the starting point not a throwaway — the customer keeps the policy and the operational muscle memory they already have.",
            "evolution in place reframes the project from rip-and-replace to extend-what-you-own.",
        ],
        "favors_lead": ["", ""],
        "trap": [
            "Put the customer's own existing policy on the table and ask each vendor to carry it forward — make re-creation effort visible.",
            "Frame the competing platform honestly as a re-platform of both on-ramps and let the customer weigh that cost.",
        ],
        "sme": [
            "Confirm the current supported migration and coexistence path from the existing DNS-security on-ramp to the evolved platform — see the code-revision cautions below before promising in-place continuity.",
            "Validate which policy constructs identities and reports carry forward cleanly versus needing rebuild.",
        ],
    },
]

def test_block(t):
    p = doc.add_paragraph()
    r = p.add_run(t["name"])
    r.bold = True
    r.font.size = Pt(11.5)
    r.font.color.rgb = INK
    p.paragraph_format.space_before = Pt(9)
    p.paragraph_format.space_after = Pt(1)

    micro_label("TEST DESIGN", "0b5cab", None)
    for b in t["design"]:
        bullet(b)

    micro_label("WHY IT FAVORS US", "0b7a4b", None)
    for i, b in enumerate(t["favors"]):
        lead = t.get("favors_lead", [None]*len(t["favors"]))[i] or None
        bullet(b, lead=lead)

    micro_label("TRAP TO SET", "8a5a00", None)
    for b in t["trap"]:
        bullet(b)

    micro_label("SME VALIDATION", "9a1c1c", None)
    for b in t["sme"]:
        bullet(b)

for t in tests:
    test_block(t)

# ---------------------------------------------------------------- code revision cautions
h1("Code-revision cautions  (internal only)")
body("Treat everything in this section as version-sensitive. None of it belongs on the customer scorecard or in any leave-behind. Confirm against current release notes and the account's entitlements before relying on a capability in a live test.", italic=True, color=ALERT, space_after=4)
bullet("any capability you intend to demo against the running code train in the customer's tenant — not against a data sheet or a marketing tier. Tenants drift behind the latest release.", lead="Confirm ")
bullet("whether a feature you plan to show is generally available or still controlled-availability or early-access. Do not demo a controlled-availability feature as though it were shipping.", lead="Check ")
bullet("the minimum edge code train required for the on-ramp and automated-tunnel behavior you intend to show — the SD-WAN edge image and the security-cloud feature can have a floor that this fabric has not reached.", lead="Verify ")
bullet("migration and coexistence behavior from the existing DNS-security on-ramp against current guidance — in-place continuity claims are the highest-risk to make and the most version-bound.", lead="Pin ")
bullet("the competitor's claims to its current shipping release as well — do not contrast our roadmap against their shipping code or our shipping code against their roadmap. Match release-to-release.", lead="Hold ")
bullet("every figure. Resolver footprint efficacy rates and performance numbers are not to be asserted live — produce them from the customer's own tenant or flag them for SME.", lead="Source ")

# ---------------------------------------------------------------- language notes
h1("Language and positioning notes")

h2("Always")
bullet("Lead from the customer's seat — \"keep the on-ramps you already run\" not \"our stack out-features theirs.\"")
bullet("Bullets first reasoning second. Keep parallel bullets in the same cadence so the contrast reads cleanly.")
bullet("Use experience assurance for the path-and-application visibility capability. Do not call it observability.")
bullet("Make the support-boundary point concretely — the IPsec handoff is a two-vendor seam during incident triage. Describe how a 2 a.m. outage actually gets worked.")
bullet("Prove live or flag for SME. An honest flag beats an asserted number every time.")
bullet("Remove Oxford commas in anything that leaves this team.")

h2("Never")
bullet("the slogans \"single-vendor accountability\" \"blast radius\" or \"capability versus operability.\" Make the underlying point in plain operational terms instead.", lead="Do not use ")
bullet("competitor tunnels as manual or impossible. They build over standards-based IPsec from this fabric. The point is the seam and the support boundary not the tunnel.", lead="Do not describe ")
bullet("efficacy numbers resolver counts or performance figures from memory. If it is not produced from the customer's tenant it is an SME flag.", lead="Do not assert ")
bullet("version numbers controlled-availability notes or roadmap timing onto anything the customer sees. Those live in this document only.", lead="Do not put ")
bullet("any company team or partner brand onto the customer scorecard unless the champion provides one.", lead="Do not add ")

h2("Concede gracefully")
bullet("the competitor's inline inspection FWaaS and data-protection pedigree where the evaluation raises it. Conceding the contested ground keeps the dimensions where the incumbent footprint separates credible.")

# footer note
foot = doc.add_paragraph()
fr = foot.add_run("Internal competitive enablement. Verify all version-bound and efficacy claims with SME before any live customer test.")
fr.italic = True
fr.font.size = Pt(8.5)
fr.font.color.rgb = MUTED
foot.paragraph_format.space_before = Pt(10)

doc.save("/home/user/node-js/deliverables/competitive-field-brief.docx")
print("saved competitive-field-brief.docx")
