// Builds the rewritten CPU chapter (EN + VI overlay). Usage: node build-cpu-lesson.mjs <repo>
import fs from 'node:fs';
import path from 'node:path';

const repo = process.argv[2];
const rel = 'phase1/week1-how-computers-work-cpu-fetch-decode-execute.json';
const enPath = path.join(repo, 'src/content', rel);
const viPath = path.join(repo, 'src/content/vi', rel);
const { sourceHash } = await import(path.join(repo, 'scripts/translation-overlay-helpers.mjs'));
const old = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const simulator = fs.readFileSync(new URL('./simulator.js', import.meta.url), 'utf8').trimEnd();
const pipelineMermaid = old.sections.find((s) => s.type === 'diagram' && s.mermaid.includes('Cycle1')).mermaid;

// ── Walkthrough scene (shared by both languages) ──────────────────────────
const ALL = ['pc', 'mem', 'ir', 'cu', 'alu', 'reg'];
const nodes = [
  { id: 'pc', label: 'PC', sub: 'next address', x: 60, y: 40 },
  { id: 'mem', label: 'Memory', sub: 'program + data', kind: 'db', x: 340, y: 40 },
  { id: 'ir', label: 'IR', sub: 'current instr', x: 60, y: 120 },
  { id: 'cu', label: 'Control unit', x: 200, y: 120 },
  { id: 'alu', label: 'ALU', x: 200, y: 200 },
  { id: 'reg', label: 'Registers', sub: 'R1, R2, R3', x: 340, y: 200 },
];
const dimExcept = (...hot) => Object.fromEntries(ALL.filter((id) => !hot.includes(id)).map((id) => [id, 'dim']));
const fwd = (from, to, label) => ({ from, to, flow: 'forward', ...(label ? { label } : {}) });
const scenes = [
  { edges: [fwd('pc', 'mem', 'read 0'), fwd('mem', 'ir')], state: { ...dimExcept('pc', 'mem', 'ir'), ir: 'hot' }, tags: { pc: 'PC 0 → 4', ir: 'LOAD R1,[100]' } },
  { edges: [fwd('ir', 'cu')], state: { ...dimExcept('ir', 'cu'), cu: 'hot' }, tags: { cu: 'LOAD: needs data' } },
  { edges: [fwd('mem', 'reg', 'read 100')], state: { ...dimExcept('mem', 'reg'), reg: 'hot' }, tags: { mem: 'box 100 = 3', reg: 'R1 = 3' } },
  { edges: [fwd('pc', 'mem', 'read 4'), fwd('mem', 'ir'), fwd('mem', 'reg')], state: { ...dimExcept('pc', 'mem', 'ir', 'reg'), reg: 'hot' }, tags: { pc: 'PC 4 → 8', ir: 'LOAD R2,[104]', reg: 'R1=3  R2=5' } },
  { edges: [fwd('pc', 'mem', 'read 8'), fwd('mem', 'ir')], state: { ...dimExcept('pc', 'mem', 'ir'), ir: 'hot' }, tags: { pc: 'PC 8 → 12', ir: 'ADD R3,R1,R2' } },
  { edges: [fwd('cu', 'alu', 'ADD'), fwd('reg', 'alu')], state: { ...dimExcept('cu', 'alu', 'reg'), alu: 'hot' }, tags: { alu: '3 + 5 = 8' } },
  { edges: [fwd('alu', 'reg')], state: { ...dimExcept('alu', 'reg'), reg: 'hot' }, tags: { reg: 'R3 = 8' } },
  { edges: [fwd('pc', 'mem', 'read 12'), fwd('mem', 'ir'), fwd('reg', 'mem', 'write 108')], state: { ...dimExcept('pc', 'mem', 'ir', 'reg'), mem: 'hot' }, tags: { pc: 'PC 12 → 16', mem: 'box 108 = 8' } },
];

// ── Mermaid (English only, shown in both languages) ───────────────────────
const cycleMermaid = `flowchart LR
  F["Fetch\\nread the instruction at PC\\nmove PC to the next one"] --> D["Decode\\nwhat does it ask for?"]
  D --> E["Execute\\ncompute, read or write data,\\nor put a new address in PC"]
  E --> F`;
const loadSequenceMermaid = `sequenceDiagram
  participant PC as Program Counter
  participant MAR
  participant MEM as Memory
  participant MDR
  participant IR as Instruction Register
  participant CU as Control Unit
  participant R as Registers
  Note over PC,IR: Fetch - get the instruction
  PC->>MAR: copy address 0
  MAR->>MEM: READ
  MEM->>MDR: instruction bytes
  MDR->>IR: LOAD R1, [100]
  PC->>PC: PC = 4
  IR->>CU: decode
  Note over MAR,R: Execute - get the data
  CU->>MAR: address 100
  MAR->>MEM: READ
  MEM->>MDR: the number 3
  MDR->>R: R1 = 3`;

// ── English text ──────────────────────────────────────────────────────────
const en = {
  tagline: 'The three-step loop a CPU repeats billions of times per second to run every program you use.',
  intro: `You write \`let z = 3 + 5\`. The CPU does not understand JavaScript. By the time your code runs, it has been turned into a list of tiny instructions like "copy the number in box 100", "add two numbers", "put the result in box 108". The CPU does one thing, over and over, billions of times per second:

**Read the next instruction → work out what it asks for → do it.**

This loop is called the **fetch-decode-execute cycle**. In this chapter you follow one four-instruction program through it, step by step, before any extra detail. You only need the previous chapters: numbers are stored in binary, and logic gates can add them.`,
  analogyTitle: 'A cook with one recipe book',
  analogy: `Picture a cook and a single big binder. Some pages hold the **recipe steps**; other pages hold the **ingredient list** with quantities. The cook keeps a **bookmark** in the binder that always marks the step to do *next*.

The cook's loop: open the binder at the bookmark and read that step (fetch), move the bookmark to the following step, work out what the step means (decode), and do it (execute). If the step says "take the amount on the ingredient page", the cook flips to that page too: a second trip into the same binder, this time for an *ingredient*, not a step.

In a computer, the binder is memory, the bookmark is the Program Counter, and the cook's small worktop is the set of registers.`,
  memoryTitle: 'Memory: one row of numbered boxes',
  memory: `Picture memory (RAM) as a long row of boxes. Each box has a number, called its **address**. The most important idea in this chapter: **the program's instructions and its data sit in the same row of boxes.** (This design is called the **von Neumann** or stored-program architecture.)

Here is the program this chapter follows. It computes 3 + 5 and saves the result:

| Address | Contents | Meaning |
|---|---|---|
| 0 | \`LOAD R1, [100]\` | copy the number in box 100 into R1 |
| 4 | \`LOAD R2, [104]\` | copy the number in box 104 into R2 |
| 8 | \`ADD R3, R1, R2\` | R3 = R1 + R2 |
| 12 | \`STORE R3, [108]\` | copy R3 into box 108 |
| 16 | \`HALT\` | stop |
| … | | |
| 100 | \`3\` | data |
| 104 | \`5\` | data |
| 108 | \`?\` | room for the result |

Each instruction takes 4 boxes (4 bytes), which is why the addresses go 0, 4, 8, 12. The instruction names (\`LOAD\`, \`ADD\`…) are a simple made-up syntax for this chapter; each real CPU family writes them its own way, as you will see near the end.`,
  partsTitle: 'Inside the CPU: four parts you need first',
  parts: `- **Program Counter (PC)**: a tiny storage slot holding **the address of the next instruction**. It is the bookmark.
- **Instruction Register (IR)**: holds **the instruction being worked on right now**.
- **Registers (R1, R2, R3…)**: a few very fast slots inside the CPU, each holding one number. Think of them as scratch paper: the CPU can only calculate on numbers that are already in registers, not directly on boxes in memory. That is why the program first LOADs 3 and 5 into registers.
- **ALU (Arithmetic Logic Unit)**: the calculator. It adds, subtracts, compares and does bitwise logic, built from the gates of the previous chapter. It has no memory of its own: numbers go in, a result comes out.

One more part does the coordinating: the **Control Unit** reads the instruction in the IR and tells the other parts what to do. Everything else (MAR, MDR, buses, caches) is plumbing you will meet later in this chapter.`,
  walkTitle: 'Running the program, step by step',
  walkCaption: 'Blue dots show what moves on each step. Watch how a LOAD goes to memory twice: once for the instruction, once for the data.',
  steps: [
    ['Fetch the first instruction', 'PC holds 0, so the CPU reads box 0 and puts the instruction `LOAD R1, [100]` into the **IR**. Straight away PC moves on to 4: it now points at the *next* instruction, before this one has even run.'],
    ['Decode it', 'The **Control Unit** reads the IR: this is a LOAD, the target is R1, and the data lives in box 100. So this instruction needs a second trip to memory.'],
    ['Execute: fetch the data', 'Second trip to memory, this time for **data**, not an instruction: the CPU reads box 100 and gets the number 3, which goes into **R1**. Same memory, different purpose.'],
    ['Same again for the second LOAD', 'PC is 4: fetch `LOAD R2, [104]` (PC moves to 8), decode it, then read box 104 and put 5 into **R2**. Two memory trips again.'],
    ['Fetch the ADD', 'PC is 8: fetch `ADD R3, R1, R2` into the IR, PC moves to 12. This instruction will need no data from memory: both numbers are already in registers.'],
    ['Execute: the ALU adds', 'The Control Unit tells the **ALU** to add, and the registers feed it R1 = 3 and R2 = 5. The sum, 8, comes out within one clock tick.'],
    ['Write the result back', 'The 8 is written into register **R3**. The ADD is done after only one trip to memory (to fetch it).'],
    ['STORE, then HALT', 'PC is 12: fetch `STORE R3, [108]` (PC moves to 16), then write R3 into box 108. That box now holds 8. The next fetch reads `HALT` at address 16 and the program stops.'],
  ],
  traceTitle: 'The whole run in one table',
  trace: `| Step | PC before | Instruction fetched | What execute does | PC after | R1 | R2 | R3 | Box 108 |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | \`LOAD R1, [100]\` | reads box 100 | 4 | 3 | – | – | ? |
| 2 | 4 | \`LOAD R2, [104]\` | reads box 104 | 8 | 3 | 5 | – | ? |
| 3 | 8 | \`ADD R3, R1, R2\` | ALU adds 3 + 5 | 12 | 3 | 5 | 8 | ? |
| 4 | 12 | \`STORE R3, [108]\` | writes box 108 | 16 | 3 | 5 | 8 | **8** |

Two things to take from this table:

**1. Fetching the instruction and reading data are different trips.** Every instruction costs one trip to memory just to *get the instruction itself* (address from the PC, result into the IR). A LOAD then makes a *second* trip to get *data* (address written inside the instruction, result into a normal register such as R1). A STORE's second trip writes data instead. ADD makes no second trip. Because instructions and data share one memory, both trips use the same path, which is easy to mix up.

**2. PC moves forward during fetch, before the instruction runs.** While the CPU is busy with the instruction at address 0, the PC already says 4. So the PC always points to the *next* instruction, never the current one; the current one is in the IR.`,
  namesTitle: 'The three steps have names',
  names: `Each row of the table is one turn of the cycle:

- **Fetch**: read the instruction at the address in PC, place it in the IR, move PC to the next instruction.
- **Decode**: the Control Unit looks at the instruction and works out what it asks for: which operation, which registers, whether memory is involved.
- **Execute**: do it. The ALU computes, or data is read from or written to memory, or PC is changed.

Then back to fetch. The last case, changing PC, is how **jumps** work. A jump instruction simply writes a different address into PC, so the next fetch reads from somewhere else. Every \`if\`, loop and function call in your code becomes jumps like this. An infinite loop is just a jump that keeps sending PC back to the same place.`,
  cycleCaption: 'The loop the CPU repeats for every instruction. A jump changes PC during execute, so the next fetch happens at a different address.',
  codeLabel: 'CPU simulator',
  codeExplanation: `This simulator runs exactly the program from the memory table. \`fetch()\` is the first trip to memory (the instruction) and moves PC by 4; \`execute()\` makes a second trip only for LOAD and STORE. Output:

\`\`\`text
fetch    PC=0  IR=[1,1,100,0]
execute  LOAD  R1 = memory[100] = 3
fetch    PC=4  IR=[1,2,104,0]
execute  LOAD  R2 = memory[104] = 5
fetch    PC=8  IR=[2,3,1,2]
execute  ADD   R3 = R1 + R2 = 8
fetch    PC=12  IR=[3,3,108,0]
execute  STORE memory[108] = R3 = 8
fetch    PC=16  IR=[0,0,0,0]
execute  HALT
memory[108] = 8
\`\`\`

Notice that the CPU never "knows" which boxes are instructions and which are data. Box 100 is data only because no PC ever points at it. On a real CPU, HALT puts the processor into a low-power wait until an interrupt arrives instead of ending a loop.`,
  closerTitle: 'A closer look: how the CPU talks to memory',
  closer: `So far "read box 0" has been one arrow. Inside the CPU, every memory trip goes through two helper registers and a set of wires:

- **MAR (Memory Address Register)**: holds the address the CPU wants to read or write.
- **MDR (Memory Data Register)**: holds what comes back from memory, or what is about to be written.
- **Buses**: the wires between CPU and memory. The **address bus** carries the address, the **data bus** carries the bytes, and the **control bus** carries signals like READ and WRITE.

The fetch step, in full: copy PC into MAR → send READ → the instruction's bytes arrive in MDR → copy MDR into IR → add the instruction's size to PC.

A LOAD's data trip uses **the same MAR and MDR**: the address from the instruction (100) goes into MAR, READ goes out, and the number arrives in MDR, but this time it is copied into a register (R1) instead of the IR. Same path, different source of the address and different destination. The diagram below shows both trips for \`LOAD R1, [100]\`.

This is the classic textbook model. A modern CPU core actually talks to its own fast caches over wide internal paths, and caches move 64-byte blocks to and from RAM, but the address/data/control idea stays the same. Caches also split the shared memory back into an instruction cache and a data cache close to the core (a touch of the alternative **Harvard** design, where instructions and data have separate memories). See [Memory Hierarchy](/phase/phase1/memory-hierarchy).`,
  seqCaption: 'Both memory trips of LOAD R1, [100], through MAR and MDR. The first brings the instruction into the IR; the second brings the data into R1.',
  bitsTitle: 'What an instruction looks like in binary',
  bits: `In memory, an instruction is just a binary pattern of fixed size (usually 32 bits, sometimes variable). The CPU's circuits recognise it. It has two kinds of parts:

- **Opcode**: a binary code saying which operation: ADD, LOAD, JUMP and so on.
- **Operands**: which registers or values to use. An operand can be a register (\`R1\`), a constant written inside the instruction (an **immediate**, like \`#42\`), or a memory address, either fixed (\`[100]\`) or computed from a register plus an offset (\`[R2 + 8]\`, the usual way to reach a struct field or array element).

A real example, from the MIPS instruction set: \`add $3, $1, $2\` (R3 = R1 + R2) is stored as

\`000000 00001 00010 00011 00000 100000\`

Read left to right: opcode \`000000\` (meaning "a register-to-register operation"), then source registers 1 and 2, destination register 3, an unused shift field, and finally a function code \`100000\` meaning "add". Decoding is literally slicing these bit fields apart, which is fast because every MIPS instruction is 32 bits with the fields in fixed places.

**Machine code, assembly and high-level code**: machine code is the raw bits. Assembly is a readable name for each instruction. High-level languages (Python, JavaScript) are translated down, by a compiler or interpreter, until machine code is what the CPU runs. The same "load a number from R2 + 8 into register 1" looks different in each real assembly language:

| | Syntax |
|---|---|
| This chapter | \`LOAD R1, [R2+8]\` |
| MIPS / RISC-V | \`lw $1, 8($2)\` / \`lw x1, 8(x2)\` |
| ARM64 | \`ldr x1, [x2, #8]\` |
| x86-64 | \`mov rax, [rbx+8]\` |`,
  execTitle: 'Execute in more detail: the main kinds of instructions',
  exec: `What "execute" does depends on the instruction:

**Arithmetic and logic** (ADD, SUB, AND, OR, XOR, shifts): register values go into the ALU, the result goes into the destination register. The ALU also updates the **flags** register: Zero (result was 0), Carry (unsigned overflow), Sign (result negative), Overflow (signed overflow). Simple operations take one clock tick; multiplication takes a few; division can take tens.

**Load** (\`LOAD R1, [R2+8]\`): compute the address (R2 + 8), read that box, put the number in R1. The second memory trip you saw in the walkthrough.

**Store** (\`STORE R1, [R2+8]\`): compute the address, write R1 into that box.

**Compare and branch** (\`BEQ R1, R2, label\`: "jump to label if R1 equals R2"): the ALU compares the two values. If the condition holds, PC is set to the label's address; otherwise PC keeps the value fetch already gave it and the program carries on. Some CPU families do this in one instruction (MIPS, RISC-V); others first run a compare instruction that sets the flags, then a branch that checks them (x86, ARM).

**Jump** (\`J label\`): always set PC to the label's address.

**Why this matters for speed:** a memory trip is far slower than the ALU. Adding two registers takes about one clock tick; reading a number that is in the CPU's nearest cache takes about 4–5 ticks; reading one that has to come all the way from RAM takes about 200–400 ticks. Where your data lives often matters more than how many instructions you run. The [Memory Hierarchy](/phase/phase1/memory-hierarchy) chapter is all about this.`,
  clockTitle: 'The clock: the CPU’s heartbeat',
  clock: `All of these steps move in time with a **clock**: an electrical signal that switches between low and high at a steady rate. On each tick the CPU's circuits save the results of the previous step and start the next one.

A **3.5 GHz** clock ticks 3,500,000,000 times per second, so one tick lasts about 0.286 nanoseconds. That does *not* mean 3.5 billion instructions per second: one instruction may need several ticks (for example, waiting on memory), and modern CPUs can also finish several instructions in one tick.

The average number of ticks per instruction is called **CPI (cycles per instruction)**. A handy formula:

**Run time = number of instructions × CPI × time per tick**

So there are three ways to go faster: a faster clock, a better CPU design (lower CPI), or fewer instructions (a better compiler or algorithm).`,
  isaTitle: 'ISA: the contract between hardware and software',
  isa: `Our made-up \`LOAD\`/\`ADD\` syntax raises a question: who decides which instructions a CPU understands? That list is called the **Instruction Set Architecture (ISA)**. It specifies every instruction, its binary encoding, how many registers there are and how memory may be addressed. A program compiled for one ISA runs on any CPU that implements that ISA, whatever its internal design.

There are two broad styles:

- **RISC (Reduced Instruction Set Computer)**: a small set of simple instructions, all the same length. Only LOAD and STORE touch memory; everything else works on registers. Our chapter's program is written in this style: load, load, add, store.
- **CISC (Complex Instruction Set Computer)**: many instructions, of varying length, some doing several things at once. On x86, \`add rax, [rbx]\` adds a number straight from memory. Inside, modern x86 chips split such an instruction into simpler RISC-like steps called **micro-ops** (here: a load, then an add).

The main ISA families:

- **x86 / x86-64** (CISC): Intel and AMD. Most Windows PCs and many servers.
- **ARM / ARM64** (RISC): almost every phone, Apple Silicon Macs, Windows-on-ARM laptops, and a growing share of cloud servers (AWS Graviton, Google Axion, Microsoft Cobalt, NVIDIA Grace).
- **RISC-V** (RISC): an open, royalty-free ISA from UC Berkeley (2010), common in microcontrollers and storage controllers and moving into larger chips.
- **MIPS** (RISC): once big in workstations and routers and long the standard teaching ISA; many courses (and MIPS the company, in 2021) have moved to RISC-V.

Today the line between RISC and CISC is blurry: the ISA is the compatibility contract, and the engine inside is whatever runs it fastest.`,
  perfTitle: 'What this means for your code',
  perf: `- A tight loop over an array runs fast because both its instructions and its data stay in the CPU's nearest caches, so the memory trips are short.
- A function call costs a few extra instructions (saving registers, jumping there and back). CPUs predict calls and returns very well, so the bigger win from inlining is that the compiler can optimise across the call.
- An \`if\` on **unpredictable** data (\`if (x < pivot)\` on random values) is slow because the CPU guesses wrong and has to throw away work; a predictable \`if\` is almost free. Measure before rewriting code to avoid branches.
- In \`for (let i = 0; i < n; i++)\`, the \`i < n\` check is guessed right almost every time, so the loop itself costs very little.
- \`console.log\` inside a hot loop can make it 10–100× slower: each call formats a string, allocates memory and ends in a \`write\` system call, which is microseconds of work next to the loop body's nanoseconds.`,
  intTitle: 'Going further: interrupts and exceptions',
  interrupts: `If the CPU only ever fetched the next instruction, a program stuck in an infinite loop would own the machine forever. Real CPUs add one more check to the cycle: **between instructions, check whether an interrupt is waiting.** An **interrupt** is a signal from outside the program, such as a timer tick or a network packet arriving. An **exception** is caused by the instruction itself: dividing by zero, touching memory the program may not use (a **page fault**), or deliberately asking the operating system for help (a **system call**: \`syscall\` on x86-64, \`svc\` on ARM64, \`ecall\` on RISC-V).

Either way the hardware saves the PC, switches to **kernel mode** (the privileged mode the operating system runs in) and jumps to an operating-system handler, then later resumes the program.

This is how multitasking works: a hardware timer interrupts every few milliseconds, the operating system's scheduler takes control and can switch to another program. That is why an infinite loop freezes *your program*, not the whole computer. Full treatment: [System Calls, Interrupts & I/O](/phase/phase5/system-calls-and-interrupts).`,
  pipeTitle: 'Going further: pipelining',
  pipeline: `So far the CPU finishes one instruction completely before starting the next. That is like a car factory that builds one whole car before starting the next: most stations sit idle.

**Pipelining** splits the cycle into stages and lets different instructions occupy different stages at the same time. The classic 5-stage pipeline (from MIPS):

1. **IF** (Instruction Fetch): fetch the instruction
2. **ID** (Instruction Decode): decode it and read source registers
3. **EX** (Execute): ALU operation or address calculation
4. **MEM** (Memory): the data trip, for loads and stores
5. **WB** (Write Back): write the result into the destination register

Each stage takes one tick, so once the pipeline is full, one instruction finishes every tick: ideally up to 5× the **throughput**. It does not shrink **latency**: each single instruction still passes through all 5 stages.

**Pipeline hazards** are what gets in the way:

- **Data hazard (RAW, read after write)**: instruction 2 needs a register that instruction 1 has not finished writing. The fix is **forwarding** (pass the result straight from the EX stage to the next instruction instead of waiting for WB) or a one-tick pause (a **stall**). Forwarding cannot save a **load-use** case (\`lw r1, 0(r2)\` followed by \`add r3, r1, r4\`): the loaded value exists only after MEM, so one stall remains. Compilers try to put an unrelated instruction in that slot.
- **Control hazard**: at a branch, the CPU does not yet know which instruction comes next, but it has already fetched the following ones. If the branch is taken, those must be thrown away (**flushed**).
- **Structural hazard**: two instructions need the same piece of hardware in the same tick. Fixed by duplicating the hardware or stalling.`,
  pipeCaption: 'A 5-stage pipeline filling up: by cycle 4, four instructions are in flight in different stages. From cycle 5 (instruction 1 reaches Write Back) every stage is busy and one instruction completes per cycle.',
  modernTitle: 'Going further: how modern CPUs go even faster',
  modern: `Real high-performance cores go far beyond the 5-stage textbook pipeline:

- **Deeper pipelines** of about 14–20 stages.
- **Superscalar**: decode and start 6–10 instructions per tick (Apple M-series, AMD Zen 5, Intel P-cores). Real programs usually average 1–4 instructions per tick, called **IPC (instructions per cycle)**; cache misses and wrong branch guesses keep it below the peak.
- **Out-of-order execution**: when an instruction is stuck waiting for memory, later independent instructions run first. Results are still made to look as if everything ran in program order.
- **Register renaming**: two instructions that merely reuse the same register *name* without sharing data (write-after-read, write-after-write) are given different physical registers so they no longer have to wait for each other.
- **Branch prediction**: guess the direction of each branch and run ahead speculatively. Modern predictors (TAGE, perceptron) are right 95–99%+ of the time; a wrong guess costs about 15–20 ticks to flush and refetch.

**Why clocks stopped getting much faster.** Clock speed is limited by (1) the slowest chain of gates that must settle within one tick (the **critical path**) and (2) power and heat, which grow with frequency × voltage². Around 2005, shrinking transistors stopped lowering power per area (the end of **Dennard scaling**), so base clocks plateaued at about 3–4 GHz; in 2026 the fastest desktop chips briefly boost a few cores to about 5.5–6 GHz. (The clock itself comes from a quartz crystal at about 100 MHz, multiplied up on the chip by a circuit called a **PLL**.) The industry's answer was more cores per chip and the techniques above.`,
  mythTitle: 'Common misconceptions',
  myths: `**"A faster clock means a faster computer."** Not necessarily. Two CPUs at the same GHz can differ a lot in IPC, caches and ISA. An Apple M1 at 3.2 GHz often beats Intel chips running above 4 GHz.

**"The PC points at the instruction being executed."** No. The PC moved on during fetch; it points at the *next* instruction. The current one is in the IR. A taken branch overwrites the PC. (On x86 the PC is called RIP and behaves the same way.)

**"The program runs in exactly the order I wrote it."** Modern CPUs reorder independent instructions (out-of-order execution), invisibly to the programmer, as long as the results come out the same.

**"Registers are just fast variables."** The ALU works only on registers, so when you write \`x + y\` in C, the compiler must arrange for \`x\` and \`y\` to be in registers at that moment, or add load instructions first. Deciding which values live in the few registers (**register allocation**) is one of the hardest problems a compiler solves.`,
  takeaways: [
    'Memory is one row of numbered boxes, and a program’s **instructions and data live in the same memory** (von Neumann architecture).',
    'The CPU repeats **fetch → decode → execute**: fetch reads the instruction at the address in the **PC** into the **IR**; decode works out what it asks for; execute computes with the **ALU**, reads or writes data, or changes the PC.',
    '**Fetching an instruction and reading data are separate memory trips.** Every instruction costs one trip to get itself; a LOAD or STORE makes a second trip for data. Both go through MAR and MDR.',
    'The **PC moves to the next instruction during fetch**, before the current one runs. Jumps and taken branches work by writing a new address into the PC.',
    'The CPU calculates only on **registers**, which is why programs load data from memory first. A memory trip costs about 4–400 clock ticks; an ALU operation about one.',
    'A **3.5 GHz** clock ticks 3.5 billion times per second; run time = instructions × CPI × time per tick.',
    'The **ISA** (x86, ARM, RISC-V, MIPS) is the list of instructions a CPU family understands. **RISC** = few, simple, fixed-length instructions; **CISC** = many, complex, variable-length ones.',
    '**Pipelining** overlaps the stages of different instructions to raise throughput (not latency); hazards (data, control, structural) get in the way. Modern cores add superscalar issue, out-of-order execution and branch prediction.',
    '**Interrupts and exceptions** are checked between instructions: the CPU saves the PC, switches to kernel mode and jumps to the operating system, which is how timers, I/O, page faults and system calls take control.',
  ],
};

// ── Vietnamese text ───────────────────────────────────────────────────────
const vi = {
  title: 'CPU & Fetch-Decode-Execute',
  tagline: 'Vòng lặp ba bước mà CPU lặp lại hàng tỷ lần mỗi giây để chạy mọi chương trình bạn dùng.',
  intro: `Bạn viết \`let z = 3 + 5\`. CPU không hiểu JavaScript. Đến lúc chạy, code của bạn đã được biến thành một danh sách lệnh rất nhỏ, kiểu "chép số ở ô 100", "cộng hai số", "cất kết quả vào ô 108". CPU chỉ làm một việc, lặp đi lặp lại hàng tỷ lần mỗi giây:

**Đọc lệnh tiếp theo → hiểu lệnh đó bảo làm gì → làm.**

Vòng lặp này gọi là **chu trình fetch-decode-execute**. Bài này đi theo một chương trình 4 lệnh qua vòng lặp đó, từng bước một, trước khi thêm bất kỳ chi tiết nào. Bạn chỉ cần nhớ hai bài trước: số được lưu ở dạng nhị phân, và cổng logic có thể cộng chúng.`,
  analogyTitle: 'Người đầu bếp với một cuốn sổ công thức',
  analogy: `Hình dung một đầu bếp và một cuốn sổ lớn. Có trang ghi **các bước nấu**, có trang ghi **danh sách nguyên liệu** kèm định lượng. Đầu bếp kẹp một **thẻ đánh dấu** trong sổ, luôn chỉ vào bước *sẽ làm tiếp theo*.

Vòng lặp của đầu bếp: mở sổ ở chỗ thẻ đánh dấu và đọc bước đó (fetch), dời thẻ sang bước kế tiếp, hiểu bước đó nghĩa là gì (decode), rồi làm (execute). Nếu bước đó ghi "lấy lượng ghi ở trang nguyên liệu", đầu bếp lật sang trang đó nữa: lần lật thứ hai trong cùng cuốn sổ, lần này để lấy *nguyên liệu* chứ không phải *bước nấu*.

Trong máy tính, cuốn sổ là bộ nhớ, thẻ đánh dấu là Program Counter, còn mặt bàn nhỏ của đầu bếp là các register.`,
  memoryTitle: 'Bộ nhớ: một dãy ô có đánh số',
  memory: `Hãy hình dung bộ nhớ (RAM) là một dãy ô dài. Mỗi ô có một số thứ tự, gọi là **địa chỉ** (address). Ý quan trọng nhất của bài: **lệnh của chương trình và dữ liệu của nó nằm chung trong cùng một dãy ô.** (Cách thiết kế này gọi là kiến trúc **von Neumann**, hay stored-program.)

Đây là chương trình mà cả bài sẽ đi theo. Nó tính 3 + 5 rồi cất kết quả:

| Địa chỉ | Nội dung | Ý nghĩa |
|---|---|---|
| 0 | \`LOAD R1, [100]\` | chép số ở ô 100 vào R1 |
| 4 | \`LOAD R2, [104]\` | chép số ở ô 104 vào R2 |
| 8 | \`ADD R3, R1, R2\` | R3 = R1 + R2 |
| 12 | \`STORE R3, [108]\` | chép R3 vào ô 108 |
| 16 | \`HALT\` | dừng |
| … | | |
| 100 | \`3\` | dữ liệu |
| 104 | \`5\` | dữ liệu |
| 108 | \`?\` | chỗ để kết quả |

Mỗi lệnh chiếm 4 ô (4 byte), nên địa chỉ đi 0, 4, 8, 12. Tên lệnh (\`LOAD\`, \`ADD\`…) là một cú pháp đơn giản bài này tự đặt; mỗi dòng CPU thật viết theo kiểu riêng, gần cuối bài sẽ có so sánh.`,
  partsTitle: 'Bên trong CPU: bốn thứ cần biết trước',
  parts: `- **Program Counter (PC)**: một ô lưu trữ nhỏ giữ **địa chỉ của lệnh tiếp theo**. Nó chính là thẻ đánh dấu.
- **Instruction Register (IR)**: giữ **lệnh đang được xử lý ngay lúc này**.
- **Register (R1, R2, R3…)**: vài ô cực nhanh nằm ngay trong CPU, mỗi ô chứa một số. Hãy coi chúng là giấy nháp: CPU chỉ tính được trên số đã nằm trong register, không tính thẳng trên ô trong bộ nhớ. Vì vậy chương trình phải LOAD số 3 và 5 vào register trước.
- **ALU (Arithmetic Logic Unit)**: cái máy tính bỏ túi. Nó cộng, trừ, so sánh và làm phép logic trên bit, được ráp từ các cổng logic ở bài trước. Nó không có bộ nhớ riêng: số đi vào, kết quả đi ra.

Thêm một bộ phận làm nhiệm vụ điều phối: **Control Unit** đọc lệnh trong IR rồi bảo các bộ phận khác phải làm gì. Những thứ còn lại (MAR, MDR, bus, cache) là "đường ống" bạn sẽ gặp ở phần sau của bài.`,
  walkTitle: 'Chạy chương trình, từng bước',
  walkCaption: 'Chấm xanh cho thấy thứ gì di chuyển ở mỗi bước. Để ý lệnh LOAD chạm bộ nhớ hai lần: một lần lấy lệnh, một lần lấy dữ liệu.',
  steps: [
    ['Lấy lệnh đầu tiên', 'PC đang là 0, nên CPU đọc ô 0 và đặt lệnh `LOAD R1, [100]` vào **IR**. Ngay lập tức PC tăng lên 4: nó đã chỉ tới lệnh *kế tiếp*, trước cả khi lệnh này chạy.'],
    ['Giải mã lệnh', '**Control Unit** đọc IR: đây là lệnh LOAD, đích là R1, dữ liệu nằm ở ô 100. Vậy lệnh này cần đi bộ nhớ thêm một lần nữa.'],
    ['Thực hiện: lấy dữ liệu', 'Lần thứ hai chạm bộ nhớ, lần này để lấy **dữ liệu** chứ không phải lệnh: CPU đọc ô 100, được số 3, đặt vào **R1**. Cùng một bộ nhớ, khác mục đích.'],
    ['Lặp lại với lệnh LOAD thứ hai', 'PC là 4: lấy lệnh `LOAD R2, [104]` (PC tăng lên 8), giải mã, rồi đọc ô 104 và đặt số 5 vào **R2**. Lại hai lần chạm bộ nhớ.'],
    ['Lấy lệnh ADD', 'PC là 8: lấy `ADD R3, R1, R2` vào IR, PC tăng lên 12. Lệnh này không cần dữ liệu từ bộ nhớ: cả hai số đã nằm sẵn trong register.'],
    ['Thực hiện: ALU cộng', 'Control Unit bảo **ALU** làm phép cộng, các register đưa vào R1 = 3 và R2 = 5. Tổng là 8, có ngay trong một nhịp clock.'],
    ['Ghi kết quả', 'Số 8 được ghi vào register **R3**. Lệnh ADD xong mà chỉ chạm bộ nhớ một lần (để lấy chính nó).'],
    ['STORE, rồi HALT', 'PC là 12: lấy `STORE R3, [108]` (PC tăng lên 16), rồi ghi R3 vào ô 108. Ô đó giờ chứa 8. Lần fetch tiếp theo đọc `HALT` ở địa chỉ 16 và chương trình dừng.'],
  ],
  traceTitle: 'Cả lần chạy trong một bảng',
  trace: `| Bước | PC trước | Lệnh được lấy | Execute làm gì | PC sau | R1 | R2 | R3 | Ô 108 |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | \`LOAD R1, [100]\` | đọc ô 100 | 4 | 3 | – | – | ? |
| 2 | 4 | \`LOAD R2, [104]\` | đọc ô 104 | 8 | 3 | 5 | – | ? |
| 3 | 8 | \`ADD R3, R1, R2\` | ALU cộng 3 + 5 | 12 | 3 | 5 | 8 | ? |
| 4 | 12 | \`STORE R3, [108]\` | ghi ô 108 | 16 | 3 | 5 | 8 | **8** |

Hai điều cần rút ra từ bảng này:

**1. Lấy lệnh và đọc dữ liệu là hai lần đi bộ nhớ khác nhau.** Lệnh nào cũng tốn một lần đi bộ nhớ chỉ để *lấy chính nó* (địa chỉ lấy từ PC, kết quả vào IR). Lệnh LOAD còn đi thêm *lần thứ hai* để lấy *dữ liệu* (địa chỉ ghi ngay trong lệnh, kết quả vào một register thường như R1). Lần thứ hai của STORE thì ghi dữ liệu thay vì đọc. ADD không có lần thứ hai. Vì lệnh và dữ liệu nằm chung một bộ nhớ, cả hai lần đều đi cùng một đường, nên rất dễ nhầm.

**2. PC tăng ngay trong bước fetch, trước khi lệnh chạy.** Trong lúc CPU đang xử lý lệnh ở địa chỉ 0, PC đã là 4. Vậy PC luôn chỉ tới lệnh *kế tiếp*, không bao giờ chỉ lệnh hiện tại; lệnh hiện tại nằm trong IR.`,
  namesTitle: 'Ba bước có tên riêng',
  names: `Mỗi hàng của bảng là một vòng của chu trình:

- **Fetch** (lấy lệnh): đọc lệnh ở địa chỉ trong PC, đặt vào IR, dời PC sang lệnh kế tiếp.
- **Decode** (giải mã): Control Unit xem lệnh và xác định nó yêu cầu gì: phép toán nào, register nào, có đụng tới bộ nhớ không.
- **Execute** (thực hiện): làm việc đó. ALU tính, hoặc đọc/ghi dữ liệu trong bộ nhớ, hoặc đổi PC.

Rồi quay lại fetch. Trường hợp cuối, đổi PC, chính là cách **lệnh nhảy** (jump) hoạt động. Lệnh nhảy chỉ đơn giản ghi một địa chỉ khác vào PC, nên lần fetch tiếp theo đọc ở chỗ khác. Mọi \`if\`, vòng lặp và lời gọi hàm trong code của bạn đều thành những lệnh nhảy như vậy. Vòng lặp vô hạn chỉ là một lệnh nhảy cứ đưa PC về cùng một chỗ.`,
  cycleCaption: 'Vòng lặp CPU chạy cho mọi lệnh. Lệnh nhảy đổi PC trong bước execute, nên lần fetch kế tiếp đọc ở một địa chỉ khác.',
  codeLabel: 'Mô phỏng CPU',
  codeExplanation: `Bộ mô phỏng này chạy đúng chương trình trong bảng bộ nhớ. \`fetch()\` là lần đi bộ nhớ thứ nhất (lấy lệnh) và tăng PC thêm 4; \`execute()\` chỉ đi thêm lần thứ hai với LOAD và STORE. Output:

\`\`\`text
fetch    PC=0  IR=[1,1,100,0]
execute  LOAD  R1 = memory[100] = 3
fetch    PC=4  IR=[1,2,104,0]
execute  LOAD  R2 = memory[104] = 5
fetch    PC=8  IR=[2,3,1,2]
execute  ADD   R3 = R1 + R2 = 8
fetch    PC=12  IR=[3,3,108,0]
execute  STORE memory[108] = R3 = 8
fetch    PC=16  IR=[0,0,0,0]
execute  HALT
memory[108] = 8
\`\`\`

Để ý rằng CPU không hề "biết" ô nào là lệnh, ô nào là dữ liệu. Ô 100 là dữ liệu chỉ vì không có lúc nào PC chỉ vào nó. Trên CPU thật, HALT không thoát một vòng lặp mà đưa bộ xử lý vào trạng thái chờ tiết kiệm điện cho tới khi có interrupt.`,
  closerTitle: 'Nhìn kỹ hơn: CPU nói chuyện với bộ nhớ thế nào',
  closer: `Tới giờ, "đọc ô 0" chỉ là một mũi tên. Bên trong CPU, mỗi lần đi bộ nhớ đều qua hai register phụ và một bộ dây:

- **MAR (Memory Address Register)**: giữ địa chỉ mà CPU muốn đọc hoặc ghi.
- **MDR (Memory Data Register)**: giữ thứ bộ nhớ trả về, hoặc thứ sắp được ghi.
- **Bus**: các đường dây nối CPU với bộ nhớ. **Address bus** chở địa chỉ, **data bus** chở các byte, **control bus** chở tín hiệu như READ và WRITE.

Bước fetch, đầy đủ: chép PC vào MAR → gửi READ → các byte của lệnh về MDR → chép MDR vào IR → cộng PC thêm kích thước lệnh.

Lần đi lấy dữ liệu của LOAD dùng **đúng MAR và MDR đó**: địa chỉ trong lệnh (100) vào MAR, gửi READ, con số về MDR, nhưng lần này được chép vào một register (R1) thay vì IR. Cùng một đường, khác nguồn địa chỉ và khác nơi nhận. Sơ đồ bên dưới vẽ cả hai lần đi của \`LOAD R1, [100]\`.

Đây là mô hình sách giáo khoa kinh điển. Nhân CPU hiện đại thực ra nói chuyện với các cache rất nhanh của chính nó qua đường nội bộ rộng, và cache trao đổi với RAM theo từng khối 64 byte, nhưng ý tưởng địa chỉ/dữ liệu/điều khiển vẫn vậy. Cache gần nhân còn tách bộ nhớ chung thành instruction cache và data cache riêng (một chút của kiến trúc **Harvard**, nơi lệnh và dữ liệu nằm ở hai bộ nhớ khác nhau). Xem bài [Phân cấp bộ nhớ](/phase/phase1/memory-hierarchy).`,
  seqCaption: 'Hai lần đi bộ nhớ của LOAD R1, [100], qua MAR và MDR. Lần thứ nhất đưa lệnh vào IR; lần thứ hai đưa dữ liệu vào R1.',
  bitsTitle: 'Một lệnh trông thế nào ở dạng nhị phân',
  bits: `Trong bộ nhớ, một lệnh chỉ là một mẫu bit có độ dài cố định (thường 32 bit, đôi khi thay đổi) mà mạch của CPU nhận ra. Nó có hai loại phần:

- **Opcode**: mã nhị phân cho biết phép toán nào: ADD, LOAD, JUMP…
- **Toán hạng (operand)**: dùng register hay giá trị nào. Toán hạng có thể là một register (\`R1\`), một hằng số ghi thẳng trong lệnh (gọi là **immediate**, như \`#42\`), hoặc một địa chỉ bộ nhớ, cố định (\`[100]\`) hoặc tính từ register cộng một khoảng lệch (\`[R2 + 8]\`, cách thường dùng để tới một field của struct hay một phần tử mảng).

Một ví dụ thật, từ tập lệnh MIPS: \`add $3, $1, $2\` (R3 = R1 + R2) được lưu thành

\`000000 00001 00010 00011 00000 100000\`

Đọc từ trái sang phải: opcode \`000000\` (nghĩa là "phép toán giữa các register"), rồi hai register nguồn 1 và 2, register đích 3, một field dịch bit không dùng, và cuối cùng là mã chức năng \`100000\` nghĩa là "cộng". Giải mã đúng nghĩa là cắt các field bit này ra, và nó nhanh vì lệnh MIPS nào cũng dài 32 bit với các field ở vị trí cố định.

**Mã máy, assembly và ngôn ngữ bậc cao**: mã máy là các bit thô. Assembly là tên dễ đọc cho từng lệnh. Ngôn ngữ bậc cao (Python, JavaScript) được compiler hoặc interpreter dịch xuống cho tới khi thứ CPU chạy là mã máy. Cùng một lệnh "nạp số ở R2 + 8 vào register 1" được viết khác nhau trong từng assembly thật:

| | Cú pháp |
|---|---|
| Bài này | \`LOAD R1, [R2+8]\` |
| MIPS / RISC-V | \`lw $1, 8($2)\` / \`lw x1, 8(x2)\` |
| ARM64 | \`ldr x1, [x2, #8]\` |
| x86-64 | \`mov rax, [rbx+8]\` |`,
  execTitle: 'Execute chi tiết hơn: các loại lệnh chính',
  exec: `Execute làm gì tùy vào loại lệnh:

**Số học và logic** (ADD, SUB, AND, OR, XOR, dịch bit): giá trị register đi vào ALU, kết quả vào register đích. ALU còn cập nhật **flags register** (thanh ghi cờ): Zero (kết quả bằng 0), Carry (tràn số không dấu), Sign (kết quả âm), Overflow (tràn số có dấu). Phép đơn giản mất một nhịp clock; phép nhân mất vài nhịp; phép chia có thể mất hàng chục.

**Load** (\`LOAD R1, [R2+8]\`): tính địa chỉ (R2 + 8), đọc ô đó, đặt số vào R1. Đây là lần đi bộ nhớ thứ hai bạn đã thấy trong walkthrough.

**Store** (\`STORE R1, [R2+8]\`): tính địa chỉ, ghi R1 vào ô đó.

**So sánh và rẽ nhánh** (\`BEQ R1, R2, label\`: "nhảy tới label nếu R1 bằng R2"): ALU so sánh hai giá trị. Nếu điều kiện đúng, PC được gán địa chỉ của label; nếu không, PC giữ giá trị fetch đã cho và chương trình chạy tiếp. Có dòng CPU làm việc này trong một lệnh (MIPS, RISC-V); có dòng chạy một lệnh so sánh để đặt cờ trước, rồi một lệnh rẽ nhánh kiểm tra cờ (x86, ARM).

**Nhảy** (\`J label\`): luôn gán PC bằng địa chỉ của label.

**Vì sao điều này quan trọng với tốc độ:** một lần đi bộ nhớ chậm hơn ALU rất nhiều. Cộng hai register mất khoảng một nhịp clock; đọc một số đang nằm trong cache gần nhất của CPU mất khoảng 4–5 nhịp; đọc một số phải lấy tận RAM mất khoảng 200–400 nhịp. Dữ liệu nằm ở đâu thường quan trọng hơn chạy bao nhiêu lệnh. Bài [Phân cấp bộ nhớ](/phase/phase1/memory-hierarchy) nói kỹ về điều này.`,
  clockTitle: 'Clock: nhịp tim của CPU',
  clock: `Mọi bước ở trên đều đi theo nhịp của một **clock**: một tín hiệu điện chuyển qua lại giữa mức thấp và mức cao với tốc độ đều đặn. Ở mỗi nhịp, mạch của CPU chốt lại kết quả của bước trước và bắt đầu bước tiếp theo.

Clock **3.5 GHz** đập 3.500.000.000 nhịp mỗi giây, nên mỗi nhịp dài khoảng 0,286 nano giây. Điều đó *không* có nghĩa là 3,5 tỷ lệnh mỗi giây: một lệnh có thể cần nhiều nhịp (ví dụ phải chờ bộ nhớ), và CPU hiện đại cũng có thể hoàn thành nhiều lệnh trong một nhịp.

Số nhịp trung bình cho mỗi lệnh gọi là **CPI (cycles per instruction)**. Một công thức tiện dùng:

**Thời gian chạy = số lệnh × CPI × thời gian một nhịp**

Vậy có ba cách để nhanh hơn: clock nhanh hơn, thiết kế CPU tốt hơn (CPI thấp hơn), hoặc ít lệnh hơn (compiler hay thuật toán tốt hơn).`,
  isaTitle: 'ISA: bản hợp đồng giữa phần cứng và phần mềm',
  isa: `Cú pháp \`LOAD\`/\`ADD\` tự đặt của bài đặt ra một câu hỏi: ai quyết định một CPU hiểu những lệnh nào? Danh sách đó gọi là **Instruction Set Architecture (ISA)** (kiến trúc tập lệnh). Nó quy định mọi lệnh, cách mã hóa nhị phân của từng lệnh, có bao nhiêu register và được truy cập bộ nhớ theo những cách nào. Chương trình biên dịch cho một ISA sẽ chạy được trên mọi CPU hiện thực ISA đó, bất kể bên trong CPU được thiết kế ra sao.

Có hai phong cách lớn:

- **RISC (Reduced Instruction Set Computer)**: ít lệnh, lệnh đơn giản, cùng độ dài. Chỉ LOAD và STORE được chạm bộ nhớ; mọi lệnh khác chỉ làm việc trên register. Chương trình của bài viết theo kiểu này: load, load, add, store.
- **CISC (Complex Instruction Set Computer)**: nhiều lệnh, độ dài khác nhau, có lệnh làm nhiều việc cùng lúc. Trên x86, \`add rax, [rbx]\` cộng thẳng một số lấy từ bộ nhớ. Bên trong, chip x86 hiện đại tách lệnh kiểu này thành các bước đơn giản giống RISC gọi là **micro-op** (ở đây: một lần load, rồi một phép cộng).

Các họ ISA chính:

- **x86 / x86-64** (CISC): Intel và AMD. Phần lớn PC Windows và nhiều server.
- **ARM / ARM64** (RISC): gần như mọi điện thoại, máy Mac Apple Silicon, laptop Windows-on-ARM, và ngày càng nhiều server cloud (AWS Graviton, Google Axion, Microsoft Cobalt, NVIDIA Grace).
- **RISC-V** (RISC): ISA mở, miễn phí bản quyền, ra đời ở UC Berkeley năm 2010, phổ biến trong vi điều khiển và bộ điều khiển lưu trữ, đang tiến lên các chip lớn hơn.
- **MIPS** (RISC): từng mạnh ở workstation và router, lâu nay là ISA giảng dạy chuẩn; nhiều khóa học (và chính công ty MIPS, năm 2021) đã chuyển sang RISC-V.

Ngày nay ranh giới RISC và CISC đã mờ: ISA là bản hợp đồng tương thích, còn động cơ bên trong là bất cứ thứ gì chạy nó nhanh nhất.`,
  perfTitle: 'Điều này có ý nghĩa gì với code của bạn',
  perf: `- Một vòng lặp chặt duyệt mảng chạy nhanh vì cả lệnh lẫn dữ liệu của nó đều nằm trong các cache gần nhất của CPU, nên các lần đi bộ nhớ đều ngắn.
- Gọi hàm tốn thêm vài lệnh (lưu register, nhảy đi rồi nhảy về). CPU đoán lời gọi và lệnh return rất chính xác, nên lợi ích lớn hơn của inlining là compiler tối ưu được xuyên qua lời gọi hàm.
- Một \`if\` trên dữ liệu **khó đoán** (\`if (x < pivot)\` với giá trị ngẫu nhiên) chạy chậm vì CPU đoán sai và phải bỏ công việc đã làm; \`if\` dễ đoán thì gần như miễn phí. Hãy đo trước khi viết lại code để né rẽ nhánh.
- Trong \`for (let i = 0; i < n; i++)\`, phép kiểm tra \`i < n\` được đoán đúng gần như mọi lần, nên bản thân vòng lặp tốn rất ít.
- \`console.log\` trong một vòng lặp nóng có thể làm nó chậm đi 10–100 lần: mỗi lần gọi phải format chuỗi, cấp phát bộ nhớ và kết thúc bằng một system call \`write\`, tức hàng micro giây công việc so với vài nano giây của thân vòng lặp.`,
  intTitle: 'Đọc thêm: interrupt và exception',
  interrupts: `Nếu CPU chỉ biết lấy lệnh kế tiếp, một chương trình kẹt trong vòng lặp vô hạn sẽ chiếm máy mãi mãi. CPU thật thêm một bước kiểm tra vào chu trình: **giữa hai lệnh, xem có interrupt nào đang chờ không.** **Interrupt** là tín hiệu từ bên ngoài chương trình, như một nhịp của timer hay một gói tin mạng vừa tới. **Exception** do chính lệnh gây ra: chia cho 0, chạm vào vùng nhớ chương trình không được dùng (**page fault**), hoặc chủ động nhờ hệ điều hành làm giúp (**system call**: \`syscall\` trên x86-64, \`svc\` trên ARM64, \`ecall\` trên RISC-V).

Dù là loại nào, phần cứng cũng lưu PC, chuyển sang **kernel mode** (chế độ đặc quyền mà hệ điều hành chạy trong đó) và nhảy tới một handler của hệ điều hành, rồi sau đó cho chương trình chạy tiếp.

Đây là cách đa nhiệm hoạt động: một timer phần cứng ngắt mỗi vài mili giây, scheduler của hệ điều hành giành quyền điều khiển và có thể chuyển sang chương trình khác. Vì vậy một vòng lặp vô hạn chỉ làm treo *chương trình của bạn*, không làm treo cả máy. Trình bày đầy đủ: [System Calls, Interrupts & I/O](/phase/phase5/system-calls-and-interrupts).`,
  pipeTitle: 'Đọc thêm: pipelining',
  pipeline: `Tới giờ CPU làm xong trọn một lệnh rồi mới bắt đầu lệnh kế. Giống một nhà máy ô tô lắp xong cả chiếc xe mới bắt đầu chiếc tiếp theo: phần lớn các trạm ngồi không.

**Pipelining** chia chu trình thành các giai đoạn (stage) và cho các lệnh khác nhau nằm ở các stage khác nhau cùng lúc. Pipeline 5 stage kinh điển (của MIPS):

1. **IF** (Instruction Fetch): lấy lệnh
2. **ID** (Instruction Decode): giải mã và đọc register nguồn
3. **EX** (Execute): phép toán ALU hoặc tính địa chỉ
4. **MEM** (Memory): lần đi lấy/ghi dữ liệu, cho load và store
5. **WB** (Write Back): ghi kết quả vào register đích

Mỗi stage mất một nhịp, nên khi pipeline đã đầy, cứ mỗi nhịp lại có một lệnh hoàn thành: lý tưởng là tăng **throughput** tới 5 lần. Nó không giảm **latency**: từng lệnh riêng lẻ vẫn phải đi qua đủ 5 stage.

**Pipeline hazard** là những thứ cản trở:

- **Data hazard (RAW, read after write)**: lệnh 2 cần một register mà lệnh 1 chưa ghi xong. Cách sửa là **forwarding** (chuyển kết quả thẳng từ stage EX sang lệnh kế tiếp thay vì chờ WB) hoặc dừng một nhịp (**stall**). Forwarding không cứu được trường hợp **load-use** (\`lw r1, 0(r2)\` ngay sau đó là \`add r3, r1, r4\`): giá trị được load chỉ có sau stage MEM, nên vẫn phải stall một nhịp. Compiler cố đặt một lệnh không liên quan vào khe đó.
- **Control hazard**: tới lệnh rẽ nhánh, CPU chưa biết lệnh nào đến tiếp, nhưng đã lỡ lấy các lệnh phía sau. Nếu nhánh được rẽ, các lệnh đó phải bị bỏ đi (**flush**).
- **Structural hazard**: hai lệnh cần cùng một phần cứng trong cùng một nhịp. Sửa bằng cách nhân đôi phần cứng hoặc stall.`,
  pipeCaption: 'Pipeline 5 stage đang được lấp đầy: tới chu kỳ 4, bốn lệnh đang chạy ở bốn stage khác nhau. Từ chu kỳ 5 (lệnh 1 tới Write Back), cả năm stage đều bận và mỗi chu kỳ có một lệnh hoàn thành.',
  modernTitle: 'Đọc thêm: CPU hiện đại còn nhanh hơn bằng cách nào',
  modern: `Các nhân hiệu năng cao thật đi xa hơn nhiều so với pipeline 5 stage của sách giáo khoa:

- **Pipeline sâu hơn**, khoảng 14–20 stage.
- **Superscalar**: giải mã và bắt đầu 6–10 lệnh mỗi nhịp (Apple M-series, AMD Zen 5, P-core của Intel). Chương trình thực tế thường đạt trung bình 1–4 lệnh mỗi nhịp, gọi là **IPC (instructions per cycle)**; cache miss và đoán sai nhánh giữ nó dưới mức đỉnh.
- **Out-of-order execution**: khi một lệnh đang kẹt chờ bộ nhớ, các lệnh phía sau không phụ thuộc vào nó được chạy trước. Kết quả vẫn được sắp xếp để trông như mọi thứ chạy đúng thứ tự chương trình.
- **Register renaming**: hai lệnh chỉ trùng *tên* register mà không thật sự chia sẻ dữ liệu (write-after-read, write-after-write) được cấp hai register vật lý khác nhau, để khỏi phải chờ nhau.
- **Branch prediction**: đoán trước hướng của mỗi lệnh rẽ nhánh và chạy trước theo hướng đó. Bộ dự đoán hiện đại (TAGE, perceptron) đúng 95–99%+; đoán sai tốn khoảng 15–20 nhịp để flush và lấy lại lệnh.

**Vì sao clock không còn nhanh lên nhiều.** Tốc độ clock bị giới hạn bởi (1) chuỗi cổng logic chậm nhất phải chạy xong trong một nhịp (**critical path**) và (2) điện năng và nhiệt, vốn tăng theo tần số × điện áp². Khoảng năm 2005, thu nhỏ transistor không còn làm giảm điện năng trên mỗi đơn vị diện tích (sự kết thúc của **Dennard scaling**), nên clock cơ bản chững lại ở khoảng 3–4 GHz; năm 2026 các chip desktop nhanh nhất boost vài nhân lên khoảng 5,5–6 GHz trong thời gian ngắn. (Bản thân clock đến từ một tinh thể thạch anh khoảng 100 MHz, được một mạch tên **PLL** trên chip nhân lên.) Ngành công nghiệp đáp lại bằng cách thêm nhiều nhân trên một chip cùng các kỹ thuật ở trên.`,
  mythTitle: 'Hiểu lầm phổ biến',
  myths: `**"Clock nhanh hơn thì máy nhanh hơn."** Chưa chắc. Hai CPU cùng GHz có thể khác nhau nhiều về IPC, cache và ISA. Apple M1 ở 3,2 GHz thường nhanh hơn chip Intel chạy trên 4 GHz.

**"PC chỉ vào lệnh đang được thực hiện."** Không. PC đã tăng trong bước fetch; nó chỉ tới lệnh *kế tiếp*. Lệnh hiện tại nằm trong IR. Một lệnh rẽ nhánh được rẽ sẽ ghi đè PC. (Trên x86, PC tên là RIP và hoạt động y như vậy.)

**"Chương trình chạy đúng thứ tự tôi viết."** CPU hiện đại sắp xếp lại các lệnh không phụ thuộc nhau (out-of-order execution), lập trình viên không thấy được, miễn là kết quả vẫn như cũ.

**"Register chỉ là biến chạy nhanh."** ALU chỉ làm việc trên register, nên khi bạn viết \`x + y\` trong C, compiler phải sắp xếp để \`x\` và \`y\` nằm trong register đúng lúc đó, hoặc thêm lệnh load trước. Quyết định giá trị nào được ở trong vài register ít ỏi (**register allocation**) là một trong những bài toán khó nhất của compiler.`,
  takeaways: [
    'Bộ nhớ là một dãy ô có đánh số, và **lệnh lẫn dữ liệu của chương trình nằm chung một bộ nhớ** (kiến trúc von Neumann).',
    'CPU lặp lại **fetch → decode → execute**: fetch đọc lệnh ở địa chỉ trong **PC** vào **IR**; decode xác định lệnh yêu cầu gì; execute tính bằng **ALU**, đọc/ghi dữ liệu, hoặc đổi PC.',
    '**Lấy lệnh và đọc dữ liệu là hai lần đi bộ nhớ riêng.** Lệnh nào cũng tốn một lần để lấy chính nó; LOAD hay STORE đi thêm lần thứ hai cho dữ liệu. Cả hai đều qua MAR và MDR.',
    '**PC tăng sang lệnh kế tiếp ngay trong bước fetch**, trước khi lệnh hiện tại chạy. Lệnh nhảy và rẽ nhánh hoạt động bằng cách ghi một địa chỉ mới vào PC.',
    'CPU chỉ tính trên **register**, nên chương trình phải load dữ liệu từ bộ nhớ trước. Một lần đi bộ nhớ tốn khoảng 4–400 nhịp clock; một phép ALU khoảng một nhịp.',
    'Clock **3.5 GHz** đập 3,5 tỷ nhịp mỗi giây; thời gian chạy = số lệnh × CPI × thời gian một nhịp.',
    '**ISA** (x86, ARM, RISC-V, MIPS) là danh sách lệnh một dòng CPU hiểu được. **RISC** = ít lệnh, đơn giản, cùng độ dài; **CISC** = nhiều lệnh, phức tạp, độ dài thay đổi.',
    '**Pipelining** chồng các stage của nhiều lệnh lên nhau để tăng throughput (không giảm latency); hazard (data, control, structural) cản trở nó. Nhân hiện đại thêm superscalar, out-of-order execution và branch prediction.',
    '**Interrupt và exception** được kiểm tra giữa các lệnh: CPU lưu PC, chuyển sang kernel mode và nhảy tới hệ điều hành; đó là cách timer, I/O, page fault và system call giành quyền điều khiển.',
  ],
};

// ── Quiz (same answers in both languages; only the text differs) ──────────
const quizEn = old.quiz.map((q) => ({ ...q }));
const q = Object.fromEntries(quizEn.map((x) => [x.id, x]));
q.q3.explanation = 'The ALU (Arithmetic Logic Unit) performs computations: ADD, SUB, AND, OR, XOR, compares and shifts, on values in registers. It has no memory of its own: values go in, a result comes out.';
q.q4.explanation = 'The IR holds the instruction that was just fetched from memory. The Control Unit reads the IR to decode the instruction and decide what the execute step must do. (The address of the NEXT instruction is in the PC, not the IR.)';
q.q7.explanation = 'RISC stands for Reduced Instruction Set Computer: a small set of simple, fixed-length instructions (32 bits in MIPS), where only LOAD and STORE touch memory and everything else works on registers, like this chapter’s load, load, add, store program.';
q.q10.explanation = 'The PC is incremented during the FETCH step, right after the instruction is copied into the IR. So while the CPU works on the instruction at address 0, the PC already holds 4. A taken branch or jump in the execute step then overwrites this value.';

const quizVi = [
  { question: 'Vai trò của Program Counter (PC) là gì?', options: ['Đếm số lệnh đã được thực hiện', 'Giữ lệnh hiện tại đang được giải mã', 'Giữ địa chỉ bộ nhớ của lệnh tiếp theo cần lấy', 'Đếm số chu kỳ clock của CPU'], explanation: 'PC giữ địa chỉ bộ nhớ của lệnh TIẾP THEO cần lấy. Ngay sau khi fetch, nó được tăng lên. Một lệnh rẽ nhánh có thể ghi đè giá trị này để nhảy tới địa chỉ khác.' },
  { question: 'Ba bước trong một vòng của CPU diễn ra theo thứ tự nào?', options: ['Decode, Fetch, Execute', 'Execute, Decode, Fetch', 'Fetch, Execute, Decode', 'Fetch, Decode, Execute'], explanation: 'Fetch lấy lệnh từ bộ nhớ, Decode xác định lệnh yêu cầu gì, Execute thực hiện nó. Thứ tự này không đổi được: phải có lệnh trong tay rồi mới giải mã được.' },
  { question: 'ALU chịu trách nhiệm việc gì?', options: ['Thực hiện phép toán số học và logic trên giá trị trong register', 'Lấy lệnh từ bộ nhớ', 'Quyết định lệnh nào sẽ chạy tiếp theo', 'Quản lý kết nối giữa CPU và RAM'], explanation: 'ALU (Arithmetic Logic Unit) làm các phép tính: ADD, SUB, AND, OR, XOR, so sánh và dịch bit trên giá trị trong register. Nó không có bộ nhớ riêng: giá trị đi vào, kết quả đi ra.' },
  { question: 'Instruction Register (IR) dùng để làm gì?', options: ['Lưu địa chỉ đích của lệnh rẽ nhánh tiếp theo', 'Đệm dữ liệu đang được ghi vào bộ nhớ', 'Đếm số lệnh đã chạy để theo dõi hiệu năng', 'Giữ lệnh đang được giải mã và thực hiện'], explanation: 'IR giữ lệnh vừa được lấy từ bộ nhớ. Control Unit đọc IR để giải mã lệnh và quyết định bước execute phải làm gì. (Địa chỉ của lệnh TIẾP THEO nằm trong PC, không phải IR.)' },
  { question: 'Clock 3.5 GHz có nghĩa là gì với một CPU?', options: ['Nó chạy được 3,5 tỷ lệnh mỗi giây', 'Clock bên trong của nó dao động 3,5 tỷ lần mỗi giây', 'Nó truyền 3,5 GB dữ liệu mỗi giây', 'Nó có 3,5 tỷ transistor'], explanation: 'GHz là số tỷ lần dao động mỗi giây của tín hiệu clock. Số lệnh mỗi giây còn phụ thuộc CPI (số nhịp cho mỗi lệnh), nên 3.5 GHz không có nghĩa trực tiếp là 3,5 tỷ lệnh mỗi giây.' },
  { question: 'Pipeline hazard là gì?', options: ['Tình huống các stage của pipeline không thể chạy bình thường, gây stall hoặc sai kết quả', 'CPU quá nóng vì clock quá cao', 'Một lệnh rẽ nhánh nằm giữa vòng lặp', 'Một lần cache miss phải lấy từ RAM'], explanation: 'Pipeline hazard xảy ra khi dòng chảy bình thường của pipeline phải bị gián đoạn. Các loại gồm: data hazard (lệnh cần một giá trị chưa tính xong), control hazard (rẽ nhánh đổi PC), và structural hazard (tranh chấp phần cứng).' },
  { question: 'RISC là viết tắt của gì, và một đặc điểm chính của ISA kiểu RISC là gì?', options: ['Rapid Instruction Set Computer — các lệnh chạy song song', 'Revised Intel Standard Computer — mã hóa lệnh tương thích x86', 'Registered Instruction Set Computer — mọi phép toán đều dùng register', 'Reduced Instruction Set Computer — một tập nhỏ các lệnh đơn giản, cùng độ dài'], explanation: 'RISC là Reduced Instruction Set Computer: ít lệnh, lệnh đơn giản và cùng độ dài (32 bit trong MIPS), chỉ LOAD và STORE được chạm bộ nhớ, mọi lệnh khác làm việc trên register, giống chương trình load, load, add, store của bài.' },
  { question: 'Pipelining trong CPU nhằm mục đích gì?', options: ['Chạy một lệnh nhanh hơn bằng cách dùng nhiều transistor hơn', 'Tăng tần số clock vượt giới hạn vật lý', 'Chồng các stage fetch, decode, execute của nhiều lệnh lên nhau', 'Giảm số register cần dùng'], explanation: 'Pipelining cho các lệnh khác nhau nằm ở các stage khác nhau cùng lúc. Khi ổn định, mỗi nhịp có thể hoàn thành một lệnh, lý tưởng gần gấp 5 lần throughput với pipeline 5 stage, dù latency của từng lệnh không giảm.' },
  { question: '"Branch prediction" trong pipeline của CPU là gì?', options: ['Sắp xếp các nhánh theo thứ tự chữ cái để giảm thời gian giải mã', 'Đoán kết quả của một lệnh rẽ nhánh có điều kiện để giữ pipeline luôn đầy', 'Cache các địa chỉ đích hay dùng vào register', 'Thay lệnh rẽ nhánh bằng phép số học để tránh stall'], explanation: 'Khi gặp lệnh rẽ nhánh có điều kiện, CPU chưa biết sẽ đi hướng nào. Branch prediction đoán trước và chạy suy đoán theo hướng đã đoán. Nếu đoán sai, các lệnh chạy suy đoán bị bỏ và pipeline được nạp lại từ hướng đúng, tốn khoảng 15–20 nhịp.' },
  { question: 'Trong chu trình fetch-decode-execute, chính xác thì PC được tăng lúc nào?', options: ['Sau khi bước execute hoàn tất', 'Trong bước decode', 'Trong bước fetch, trước khi execute bắt đầu', 'Chỉ khi giải mã được một lệnh rẽ nhánh'], explanation: 'PC được tăng trong bước FETCH, ngay sau khi lệnh được chép vào IR. Vì vậy trong lúc CPU xử lý lệnh ở địa chỉ 0, PC đã là 4. Một lệnh rẽ nhánh được rẽ hoặc lệnh nhảy ở bước execute sẽ ghi đè giá trị này.' },
];

// ── Assemble ──────────────────────────────────────────────────────────────
function build(t) {
  return [
    { type: 'intro', content: t.intro },
    { type: 'analogy', title: t.analogyTitle, content: t.analogy },
    { type: 'explanation', title: t.memoryTitle, content: t.memory },
    { type: 'explanation', title: t.partsTitle, content: t.parts },
    { type: 'walkthrough', title: t.walkTitle, caption: t.walkCaption, nodes, steps: t.steps.map(([title, content], i) => ({ title, content, show: ALL, ...scenes[i] })) },
    { type: 'explanation', title: t.traceTitle, content: t.trace },
    { type: 'explanation', title: t.namesTitle, content: t.names },
    { type: 'diagram', mermaid: cycleMermaid, caption: t.cycleCaption },
    { type: 'code_example', language: 'javascript', label: t.codeLabel, code: simulator, explanation: t.codeExplanation },
    { type: 'explanation', title: t.closerTitle, content: t.closer },
    { type: 'diagram', mermaid: loadSequenceMermaid, caption: t.seqCaption },
    { type: 'explanation', title: t.bitsTitle, content: t.bits },
    { type: 'explanation', title: t.execTitle, content: t.exec },
    { type: 'explanation', title: t.clockTitle, content: t.clock },
    { type: 'explanation', title: t.isaTitle, content: t.isa },
    { type: 'callout', variant: 'tip', title: t.perfTitle, content: t.perf },
    { type: 'explanation', title: t.intTitle, content: t.interrupts },
    { type: 'explanation', title: t.pipeTitle, content: t.pipeline },
    { type: 'diagram', mermaid: pipelineMermaid, caption: t.pipeCaption },
    { type: 'explanation', title: t.modernTitle, content: t.modern },
    { type: 'explanation', title: t.mythTitle, content: t.myths },
    { type: 'key_takeaways', items: t.takeaways },
  ];
}

const enTopic = { ...old, tagline: en.tagline, readTime: '~16 min', sections: build(en), quiz: quizEn };
// key order: keep the original top-level order
const ordered = Object.fromEntries(Object.keys(old).map((k) => [k, enTopic[k]]));
fs.writeFileSync(enPath, JSON.stringify(ordered, null, 2) + '\n');

// Overlay: text fields only, same shape the translation helpers expect
const textOnly = (s) => {
  const o = { type: s.type };
  for (const k of ['title', 'content', 'explanation', 'caption', 'label', 'items']) if (s[k] !== undefined && s[k] !== '') o[k] = s[k];
  if (s.steps) o.steps = s.steps.map(({ title, content }) => ({ title, content }));
  return o;
};
const viOverlay = {
  sourceHash: sourceHash(ordered),
  title: vi.title,
  tagline: vi.tagline,
  sections: build(vi).map(textOnly),
  quiz: quizEn.map((x, i) => ({ id: x.id, ...quizVi[i] })),
};
fs.writeFileSync(viPath, JSON.stringify(viOverlay, null, 2) + '\n');

const words = (t) => Object.values(t).flat(2).join(' ').split(/\s+/).length;
console.log('written', { enWords: words(en), viWords: words(vi), sections: ordered.sections.length });
