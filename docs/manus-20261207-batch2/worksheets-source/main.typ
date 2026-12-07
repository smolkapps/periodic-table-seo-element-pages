#import "report-theme.typ": report-theme
#let db = json("content.json")
#let paper = sys.inputs.at("paper", default: "a4")
#let mode = sys.inputs.at("mode", default: "students")
#show: report-theme.with(title: "ElementaLearn Chemistry Worksheets: Batch 2", author: "ElementaLearn", body-size: 10.5pt)
// The user's print constraints override the prepared report's paper, margins,
// numbering and long-form rhythm. The skill-owned base still owns global styling.
#set page(paper: paper, margin: (x: 16mm, top: 14mm, bottom: 15mm), numbering: none, header: none, footer: context [
  #set text(size: 8pt, fill: black)
  #line(length: 100%, stroke: 0.4pt)
  #v(1.5mm)
  #grid(columns: (1fr, auto), [ElementaLearn | #paper | #if mode == "keys" [Teacher key] else [Student edition]], [#counter(page).display()])
])
#set text(font: "DejaVu Sans", lang: "en", region: "US", fill: black)
#set par(justify: false, leading: 2.5pt, spacing: 4pt)
#set heading(numbering: none)
#show link: set text(fill: black)
#let rules = {
  for i in range(6) {
    v(5.2mm)
    line(length: 100%, stroke: 0.3pt + luma(175))
  }
}
#for (ui,u) in db.units.enumerate() {
  for (li,l) in u.levels.enumerate() {
    if ui > 0 or li > 0 { pagebreak() }
    let id = "U" + (if u.number < 10 { "0" } else { "" }) + str(u.number) + "-" + l.code
    text(size: 8.5pt, weight: "bold")[#id | #u.topic | #l.label #if mode == "keys" [| ANSWER KEY]]
    v(2mm)
    text(size: 19pt, weight: "bold")[#u.title]
    v(2mm)
    if mode == "students" {
      grid(columns: (1fr, 1fr), [Name: #line(length: 52mm, stroke: 0.4pt)], [Date / class: #line(length: 40mm, stroke: 0.4pt)])
      v(2mm)
    }
    text(size: 9.5pt)[*Goal:* #l.focus]
    v(2mm)
    block(width: 100%, inset: 3mm, stroke: 0.5pt)[
      #text(size: 9pt, weight: "bold")[SUPPLIED DATA AND RULES]
      #v(1mm)
      #text(size: 9.5pt)[#l.data]
    ]
    v(2mm)
    for (qi,q) in l.questions.enumerate() {
      block(breakable: false, width: 100%)[
        #text(weight: "bold")[#(qi+1).] #q.prompt
        #if mode == "keys" {
          v(2mm)
          block(inset: (left: 3mm), stroke: (left: 1pt))[
            #text(size: 10pt)[*Answer / reasoning:* #q.answer]
          ]
          v(4mm)
        } else {
          rules
          v(3mm)
        }
      ]
    }
    v(2mm)
    text(size: 7.8pt)[Sources: #u.sources.join(", "). Accessed #db.date (ET). Full URLs: sources.csv (pack root) and content.json.]
    if mode == "keys" {
      v(3mm)
      text(size: 8.8pt)[*Marking:* Assess each numbered task for a correct result and the requested evidence. Accept equivalent wording and valid diagram rotations. Where a task asks for working, a bare answer is not complete. This is a suggested formative approach, not a standardized score.]
    }
  }
}
