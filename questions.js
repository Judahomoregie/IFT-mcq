/* ============================================================
   COMP ARCH MCQ BANK
   100 questions across 11 categories.
   Each item: { id, category, q, options[4], answer (0-3) }
   ============================================================ */

const QUESTIONS = [

  /* ---------- ARCHITECTURE BASICS ---------- */
  { id: 1, category: "Architecture Basics",
    q: "What is computer architecture?",
    options: [
      "Set of categories and methods that specify the functioning, organisation, and implementation of computer systems",
      "Set of principles and methods that specify the functioning, organisation, and implementation of computer systems",
      "Set of functions and methods that specify the functioning, organisation, and implementation of computer systems",
      "None of the mentioned"
    ], answer: 1 },

  { id: 2, category: "Architecture Basics",
    q: "What is computer organization?",
    options: [
      "Structure and behaviour of a computer system as observed by the user",
      "Structure of a computer system as observed by the developer",
      "Structure and behaviour of a computer system as observed by the developer",
      "All of the mentioned"
    ], answer: 2 },

  { id: 3, category: "Architecture Basics",
    q: "Which of the following is a type of computer architecture?",
    options: ["Microarchitecture", "Harvard Architecture", "Von-Neumann Architecture", "All of the mentioned"],
    answer: 3 },

  { id: 4, category: "Architecture Basics",
    q: "Which of the following is a type of architecture used in computers nowadays?",
    options: ["Microarchitecture", "Harvard Architecture", "Von-Neumann Architecture", "System Design"],
    answer: 2 },

  { id: 5, category: "Architecture Basics",
    q: "Which of the following are subcategories of computer architecture?",
    options: ["Microarchitecture", "Instruction set architecture", "Systems design", "All of the mentioned"],
    answer: 3 },

  { id: 6, category: "Architecture Basics",
    q: "Which of these architectures is more power efficient?",
    options: ["RISC", "ISA", "IANA", "CISC"], answer: 0 },

  { id: 21, category: "Architecture Basics",
    q: "What is the full form of ISA (as used for the original PC expansion bus)?",
    options: ["Industry Standard Architecture", "International Standard Architecture", "International American Standard", "None of the mentioned"],
    answer: 0 },

  { id: 22, category: "Architecture Basics",
    q: "Which of the following is the full form of CISC?",
    options: ["Complex Instruction Sequential Compilation", "Complete Instruction Sequential Compilation", "Computer Integrated Sequential Compiler", "Complex Instruction Set Computer"],
    answer: 3 },

  { id: 33, category: "Architecture Basics",
    q: "What does ISO stand for?",
    options: ["International Software Organisation", "Industrial Software Organisation", "International Standards Organisation", "Industrial Standards Organisation"],
    answer: 2 },

  /* ---------- ISA, RISC & CISC ---------- */
  { id: 7, category: "ISA, RISC & CISC",
    q: "What does CSA stand for?",
    options: ["Computer Service Architecture", "Computer Speed Addition", "Carry Save Addition", "None of the mentioned"],
    answer: 2 },

  { id: 8, category: "ISA, RISC & CISC",
    q: "If an exception is raised and the succeeding instructions are completed before it is handled, the processor is said to have ______",
    options: ["Generation word", "Exception handling", "Imprecise exceptions", "None of the mentioned"],
    answer: 2 },

  { id: 10, category: "ISA, RISC & CISC",
    q: "The IA-32 system follows which of the following designs?",
    options: ["CISC", "SIMD", "RISC", "None of the mentioned"], answer: 0 },

  { id: 11, category: "ISA, RISC & CISC",
    q: "Which of the following architectures is suitable for a wide range of data types?",
    options: ["IA-32", "ARM", "ASUS Firebird", "68000"], answer: 0 },

  { id: 12, category: "ISA, RISC & CISC",
    q: "In IA-32 architecture, along with the general flags, which of the following control/system flags are also provided?",
    options: ["TF", "IOPL", "IF", "All of the mentioned"], answer: 3 },

  { id: 13, category: "ISA, RISC & CISC",
    q: "VLIW architecture follows a ______ approach to achieve parallelism.",
    options: ["SISD", "MIMD", "MISD", "SIMD"], answer: 1 },

  { id: 14, category: "ISA, RISC & CISC",
    q: "What does VLIW stand for?",
    options: ["Very Long Instruction Width", "Very Large Instruction Word", "Very Long Instruction Width", "Very Long Instruction Word"],
    answer: 3 },

  { id: 15, category: "ISA, RISC & CISC",
    q: "In CISC architecture, complex instructions are implemented directly in hardware using a large number of ______",
    options: ["CMOS", "Register", "Transistors", "Diodes"], answer: 2 },

  { id: 16, category: "ISA, RISC & CISC",
    q: "Both the CISC and RISC architectures were developed to reduce the ______",
    options: ["Time delay", "Semantic gap", "Cost", "All of the mentioned"], answer: 1 },

  { id: 17, category: "ISA, RISC & CISC",
    q: "________ are the different ways of generating control signals.",
    options: ["Hardwired", "Micro-instruction", "Micro-programmed", "Both Micro-programmed and Hardwired"],
    answer: 3 },

  { id: 18, category: "ISA, RISC & CISC",
    q: "If the instruction ADD R1, R2, R3 executes in a pipelined system, the value of S (average cycles per instruction, from the basic performance equation) is roughly:",
    options: ["2", "~1", "~7", "2"], answer: 1 },

  { id: 20, category: "ISA, RISC & CISC",
    q: "For a given finite number of instructions to be executed, which processor design provides faster execution by issuing multiple instructions per cycle?",
    options: ["ANSA", "Super-scalar", "ISA", "All of the mentioned"], answer: 1 },

  /* ---------- MEMORY & DRAM ---------- */
  { id: 23, category: "Memory & DRAM",
    q: "The reason DRAM cells lose their stored state over time is ________",
    options: ["Use of shift registers", "The lower voltage levels", "Usage of capacitors to store the charge, which leaks", "None of the mentioned"],
    answer: 2 },

  { id: 24, category: "Memory & DRAM",
    q: "To read multiple bytes of a memory row at the same time during a burst access, we make use of ______",
    options: ["Memory extension", "Cache", "A shift register", "Latch"], answer: 2 },

  { id: 25, category: "Memory & DRAM",
    q: "A key difference in the address/data interface between DRAM and SDRAM is _______",
    options: ["The requirement of more address lines in SDRAM's", "The usage of a buffer (latch) in SDRAM's for synchronous burst access", "The usage of more pins in SDRAM's", "None of the mentioned"],
    answer: 1 },

  { id: 26, category: "Memory & DRAM",
    q: "A memory chip can be disabled or cut off from the bus using ______",
    options: ["ACPT", "RESET", "LOCK", "Chip select"], answer: 3 },

  { id: 27, category: "Memory & DRAM",
    q: "The memory controller multiplexes row/column addresses after receiving the _____ signal.",
    options: ["INTR", "ACK", "RESET", "Request"], answer: 3 },

  { id: 28, category: "Memory & DRAM",
    q: "Data is transferred over the RAMBUS interface as _______",
    options: ["Blocks", "Swing voltages", "Bits", "Packets"], answer: 3 },

  { id: 29, category: "Memory & DRAM",
    q: "Memory devices that are similar to EEPROM but differ mainly in cost-effectiveness are ______",
    options: ["CMOS", "Memory sticks", "Blu-ray devices", "Flash memory"], answer: 3 },

  { id: 30, category: "Memory & DRAM",
    q: "Flash memory modules designed specifically to replace the function of a hard disk are called ______",
    options: ["RIMM", "FIMM", "Flash drives (SSDs)", "DIMM"], answer: 2 },

  { id: 31, category: "Memory & DRAM",
    q: "A key drawback of building very large memories purely from DRAM is ______________",
    options: ["The slow speed of operation relative to SRAM", "The large cost factor", "The inefficient memory organisation", "All of the mentioned"],
    answer: 0 },

  { id: 32, category: "Memory & DRAM",
    q: "A 4K-bit memory chip has 19 external connections in total and 8 data lines. How many address lines does it have? (Hint: 4096 bits ÷ 8 data lines = 512 locations, plus 2 pins for power/ground)",
    options: ["10", "12", "9", "8"], answer: 2 },

  /* ---------- CACHE MEMORY ---------- */
  { id: 9, category: "Cache Memory",
    q: "To reduce the average memory access time seen by the CPU, we generally make use of ______",
    options: ["SDRAM's", "Heaps", "Cache's", "Higher capacity RAM's"], answer: 2 },

  { id: 19, category: "Cache Memory",
    q: "The small, extremely fast RAM's sitting between the CPU and main memory are called ________",
    options: ["Heaps", "Accumulators", "Stacks", "Cache"], answer: 3 },

  { id: 34, category: "Cache Memory",
    q: "The bit used to signify that a cache block has been modified since being loaded is ________",
    options: ["Flag bit", "Reference bit", "Update bit", "Dirty bit"], answer: 3 },

  { id: 35, category: "Cache Memory",
    q: "During a write operation, if the required block is not present in the cache, a ______ occurs.",
    options: ["Write miss", "Write latency", "Write hit", "Write delay"], answer: 0 },

  { id: 36, category: "Cache Memory",
    q: "Using direct mapping in a 16-bit addressable system, the higher-order 5 bits of the address are typically used for the ________",
    options: ["Id", "Word", "Tag", "Block"], answer: 2 },

  { id: 37, category: "Cache Memory",
    q: "The bit used to indicate whether a cache block was recently accessed (used by some replacement policies) is _______",
    options: ["Reference bit", "Dirty bit", "Control bit", "Idle bit"], answer: 0 },

  { id: 38, category: "Cache Memory",
    q: "The number of successful memory accesses, stated as a fraction of total accesses, is called the _____",
    options: ["Access rate", "Success rate", "Hit rate", "Miss rate"], answer: 2 },

  /* ---------- PIPELINING ---------- */
  { id: 39, category: "Pipelining",
    q: "What is pipelining in computer architecture?",
    options: [
      "Executing multiple programs simultaneously on different processors",
      "Overlapping the execution of multiple instructions by dividing them into stages",
      "Storing multiple instructions in cache before execution",
      "Running a single instruction multiple times"
    ], answer: 1 },

  { id: 40, category: "Pipelining",
    q: "The five classic stages of a basic RISC pipeline are:",
    options: [
      "Fetch, Decode, Execute, Memory, Write-back",
      "Fetch, Load, Store, Execute, Halt",
      "Compile, Assemble, Link, Load, Run",
      "Fetch, Cache, Decode, Branch, Store"
    ], answer: 0 },

  { id: 41, category: "Pipelining",
    q: "A data hazard occurs when:",
    options: [
      "Two instructions try to use the same functional unit at the same time",
      "An instruction depends on the result of a previous instruction still in the pipeline",
      "A branch instruction changes the program counter unexpectedly",
      "The cache experiences a miss during fetch"
    ], answer: 1 },

  { id: 42, category: "Pipelining",
    q: "Which technique is commonly used to resolve data hazards without stalling the pipeline?",
    options: ["Branch prediction", "Operand forwarding (bypassing)", "Loop unrolling", "Cache prefetching"],
    answer: 1 },

  { id: 43, category: "Pipelining",
    q: "A control hazard in a pipeline is primarily caused by:",
    options: ["Arithmetic overflow", "Branch and jump instructions", "Memory bank conflicts", "Register file size limitations"],
    answer: 1 },

  { id: 44, category: "Pipelining",
    q: "Which of the following best describes a structural hazard?",
    options: [
      "Insufficient hardware resources to support all instructions in the pipeline simultaneously",
      "A program contains an infinite loop",
      "Two instructions require different opcodes",
      "The compiler generates incorrect machine code"
    ], answer: 0 },

  { id: 45, category: "Pipelining",
    q: "Branch prediction is used to:",
    options: [
      "Eliminate the need for a program counter",
      "Reduce the performance penalty caused by control hazards",
      "Increase the number of pipeline stages",
      "Replace the need for cache memory"
    ], answer: 1 },

  { id: 46, category: "Pipelining",
    q: "In a pipelined processor, inserting a 'bubble' or no-operation (NOP) is also known as:",
    options: ["Forwarding", "Pipeline stalling", "Speculative execution", "Register renaming"],
    answer: 1 },

  { id: 47, category: "Pipelining",
    q: "Superscalar architecture improves performance by:",
    options: [
      "Increasing clock speed only",
      "Issuing and executing multiple instructions per clock cycle",
      "Reducing the number of pipeline stages",
      "Using only one execution unit more efficiently"
    ], answer: 1 },

  { id: 48, category: "Pipelining",
    q: "Out-of-order execution allows a processor to:",
    options: [
      "Execute instructions in any order regardless of dependencies",
      "Execute independent instructions as resources become available, rather than strictly in program order",
      "Skip instructions that are not needed",
      "Avoid using a pipeline altogether"
    ], answer: 1 },

  /* ---------- ADDRESSING MODES & ISA ---------- */
  { id: 49, category: "Addressing Modes & ISA",
    q: "In immediate addressing mode, the operand is:",
    options: [
      "Found in a register",
      "Specified directly within the instruction itself",
      "Found at an address stored in a register",
      "Located on the stack"
    ], answer: 1 },

  { id: 50, category: "Addressing Modes & ISA",
    q: "In register indirect addressing mode, the named register contains:",
    options: ["The operand itself", "The address of the operand", "The opcode of the instruction", "The next instruction to execute"],
    answer: 1 },

  { id: 51, category: "Addressing Modes & ISA",
    q: "Which addressing mode is most useful for accessing array elements using a loop counter?",
    options: ["Immediate addressing", "Direct addressing", "Indexed addressing", "Implied addressing"],
    answer: 2 },

  { id: 52, category: "Addressing Modes & ISA",
    q: "A zero-address instruction format is typically associated with which type of machine?",
    options: ["Register machine", "Stack-based machine", "Accumulator machine", "General register machine"],
    answer: 1 },

  { id: 53, category: "Addressing Modes & ISA",
    q: "Which of the following is a key characteristic of RISC instruction sets?",
    options: [
      "A large number of complex, multi-cycle instructions",
      "A small number of simple instructions that mostly execute in one cycle",
      "Extensive use of microcode for every instruction",
      "Variable-length instructions only"
    ], answer: 1 },

  { id: 54, category: "Addressing Modes & ISA",
    q: "In a load-store architecture, arithmetic and logic instructions:",
    options: ["Can operate directly on memory operands", "Can only operate on values held in registers", "Require microcode to access memory", "Always involve the stack"],
    answer: 1 },

  { id: 55, category: "Addressing Modes & ISA",
    q: "An instruction format that specifies one operand explicitly and uses an accumulator implicitly for the other is called a:",
    options: ["Zero-address instruction", "One-address instruction", "Two-address instruction", "Three-address instruction"],
    answer: 1 },

  { id: 56, category: "Addressing Modes & ISA",
    q: "Variable-length instruction encoding is a characteristic typically found in:",
    options: ["RISC architectures", "CISC architectures", "VLIW architectures only", "Harvard architectures only"],
    answer: 1 },

  /* ---------- ARITHMETIC & ALU ---------- */
  { id: 57, category: "Arithmetic & ALU",
    q: "Booth's algorithm is primarily used for:",
    options: ["Floating-point division", "Efficient multiplication of signed binary numbers", "Computing square roots", "Sorting numerical arrays"],
    answer: 1 },

  { id: 58, category: "Arithmetic & ALU",
    q: "In the IEEE 754 single-precision floating-point format, how many bits are allocated to the exponent?",
    options: ["8 bits", "11 bits", "23 bits", "32 bits"], answer: 0 },

  { id: 59, category: "Arithmetic & ALU",
    q: "In the IEEE 754 single-precision format, how many bits are used for the mantissa (fraction)?",
    options: ["8 bits", "11 bits", "23 bits", "52 bits"], answer: 2 },

  { id: 60, category: "Arithmetic & ALU",
    q: "A carry look-ahead adder improves performance over a ripple-carry adder by:",
    options: [
      "Eliminating the need for carry bits entirely",
      "Computing carry bits in advance using additional logic, reducing propagation delay",
      "Using software to calculate the sum",
      "Performing addition serially, one bit at a time"
    ], answer: 1 },

  { id: 61, category: "Arithmetic & ALU",
    q: "Two's complement representation is used in computers mainly to:",
    options: ["Simplify subtraction by converting it into addition", "Increase the number of bits available for data", "Speed up multiplication only", "Represent only unsigned numbers"],
    answer: 0 },

  { id: 62, category: "Arithmetic & ALU",
    q: "Overflow in signed binary addition occurs when:",
    options: [
      "The result requires more bits than the operands and the sign bit becomes incorrect",
      "The carry-out of the most significant bit is always 1",
      "Two operands have different signs",
      "The result is exactly zero"
    ], answer: 0 },

  { id: 63, category: "Arithmetic & ALU",
    q: "A half adder differs from a full adder in that a half adder:",
    options: ["Can add three bits including a carry-in", "Can only add two single bits and does not accept a carry-in", "Is used only for subtraction", "Requires more logic gates than a full adder"],
    answer: 1 },

  { id: 64, category: "Arithmetic & ALU",
    q: "In the restoring division algorithm, when a subtraction step produces a negative result, the algorithm:",
    options: ["Terminates immediately with an error", "Adds back the divisor to restore the previous value", "Doubles the divisor", "Switches to multiplication"],
    answer: 1 },

  { id: 65, category: "Arithmetic & ALU",
    q: "Floating-point numbers are normalized primarily to:",
    options: ["Reduce the number of bits needed", "Ensure a consistent representation and maximize precision", "Make addition impossible", "Convert them into integers"],
    answer: 1 },

  { id: 66, category: "Arithmetic & ALU",
    q: "The Arithmetic Logic Unit (ALU) of a processor is responsible for:",
    options: ["Storing the program counter", "Performing arithmetic and bitwise logical operations", "Managing input/output devices", "Fetching instructions from memory"],
    answer: 1 },

  /* ---------- MEMORY & CACHE (ADVANCED) ---------- */
  { id: 67, category: "Memory & Cache (Advanced)",
    q: "In fully associative cache mapping, an incoming memory block can be placed:",
    options: ["Only in one specific cache line", "In any available cache line", "Only in cache lines with an even index", "Nowhere; fully associative caches don't exist"],
    answer: 1 },

  { id: 68, category: "Memory & Cache (Advanced)",
    q: "Set-associative mapping is best described as a compromise between:",
    options: ["Direct mapping and virtual memory", "Direct mapping and fully associative mapping", "Paging and segmentation", "Cache memory and main memory"],
    answer: 1 },

  { id: 69, category: "Memory & Cache (Advanced)",
    q: "The Least Recently Used (LRU) replacement policy evicts:",
    options: ["The block that was loaded first", "A randomly selected block", "The block that has not been accessed for the longest time", "The block with the smallest tag value"],
    answer: 2 },

  { id: 70, category: "Memory & Cache (Advanced)",
    q: "A Translation Lookaside Buffer (TLB) is used to:",
    options: ["Store frequently used data values", "Cache recent virtual-to-physical address translations", "Store the OS page-replacement algorithm", "Hold interrupt vectors"],
    answer: 1 },

  { id: 71, category: "Memory & Cache (Advanced)",
    q: "In a paging system, a 'page fault' occurs when:",
    options: ["A page is found in main memory", "The requested page is not currently in main memory and must be loaded from disk", "The CPU executes an invalid instruction", "The cache experiences a hit"],
    answer: 1 },

  { id: 72, category: "Memory & Cache (Advanced)",
    q: "Virtual memory allows a computer to:",
    options: ["Run programs larger than the available physical memory", "Eliminate the need for a hard disk", "Increase the clock speed of the CPU", "Avoid the use of an MMU"],
    answer: 0 },

  { id: 73, category: "Memory & Cache (Advanced)",
    q: "The principle of locality that justifies the use of cache memory includes:",
    options: ["Temporal locality and spatial locality", "Vertical locality and horizontal locality", "Static locality and dynamic locality", "Primary locality and secondary locality"],
    answer: 0 },

  { id: 74, category: "Memory & Cache (Advanced)",
    q: "Write-through and write-back are two policies that determine:",
    options: ["How cache blocks are replaced", "When data written to cache is also written to main memory", "How addresses are translated", "How interrupts are prioritized"],
    answer: 1 },

  { id: 75, category: "Memory & Cache (Advanced)",
    q: "A write-back cache policy generally offers which advantage over write-through?",
    options: ["Simpler hardware design", "Reduced memory traffic, since writes reach main memory less frequently", "Guaranteed data consistency at all times", "Elimination of the need for a dirty bit"],
    answer: 1 },

  { id: 76, category: "Memory & Cache (Advanced)",
    q: "The Memory Management Unit (MMU) is primarily responsible for:",
    options: ["Executing arithmetic instructions", "Translating virtual addresses into physical addresses", "Managing the instruction pipeline", "Generating clock signals"],
    answer: 1 },

  /* ---------- I/O & INTERRUPTS ---------- */
  { id: 77, category: "I/O & Interrupts",
    q: "In programmed I/O, the CPU:",
    options: [
      "Is interrupted only when an I/O device needs attention",
      "Continuously polls the device status, wasting CPU cycles while waiting",
      "Delegates all data transfer to a DMA controller",
      "Never communicates with I/O devices directly"
    ], answer: 1 },

  { id: 78, category: "I/O & Interrupts",
    q: "Interrupt-driven I/O improves efficiency over programmed I/O because:",
    options: ["The CPU can perform other tasks until the device signals it is ready", "It eliminates the need for an interrupt service routine", "It requires no hardware support", "Devices no longer need a controller"],
    answer: 0 },

  { id: 79, category: "I/O & Interrupts",
    q: "Direct Memory Access (DMA) allows:",
    options: ["The CPU to handle every byte of data transfer individually", "Data to be transferred between memory and I/O devices without continuous CPU intervention", "Devices to bypass main memory entirely", "Interrupts to be disabled permanently"],
    answer: 1 },

  { id: 80, category: "I/O & Interrupts",
    q: "When multiple devices request interrupts simultaneously, deciding which gets serviced first is handled by:",
    options: ["Cache coherence", "Interrupt priority / arbitration", "Address translation", "Pipelining"],
    answer: 1 },

  { id: 81, category: "I/O & Interrupts",
    q: "A vectored interrupt system works by:",
    options: ["Having each device provide the address of its own interrupt service routine", "Polling each device in a fixed sequence", "Disabling all other devices during the interrupt", "Using only software polling, with no hardware support"],
    answer: 0 },

  { id: 82, category: "I/O & Interrupts",
    q: "Daisy-chaining is a bus-arbitration method that:",
    options: ["Increases the clock frequency of the bus", "Determines which device gets control of the bus by passing a grant signal sequentially through devices", "Encrypts data being transferred", "Eliminates the need for interrupts"],
    answer: 1 },

  { id: 83, category: "I/O & Interrupts",
    q: "Memory-mapped I/O means that:",
    options: ["I/O devices are assigned addresses within the same address space as main memory", "I/O devices can never be addressed by the CPU", "Only DMA controllers can access I/O devices", "I/O operations use a completely separate set of instructions with no addresses"],
    answer: 0 },

  { id: 84, category: "I/O & Interrupts",
    q: "An Interrupt Service Routine (ISR) is:",
    options: ["A hardware component that generates clock pulses", "A piece of code executed in response to an interrupt to handle the event", "The main program loop of an operating system", "A type of cache replacement algorithm"],
    answer: 1 },

  /* ---------- PARALLEL PROCESSING ---------- */
  { id: 85, category: "Parallel Processing",
    q: "According to Flynn's taxonomy, a traditional single-core processor executing one instruction stream on one data stream is classified as:",
    options: ["SISD", "SIMD", "MISD", "MIMD"], answer: 0 },

  { id: 86, category: "Parallel Processing",
    q: "SIMD (Single Instruction, Multiple Data) architecture is well suited for:",
    options: ["Running completely unrelated programs simultaneously", "Applying the same operation to many data elements at once, such as in graphics processing", "Executing a single instruction on a single data element", "Managing interrupts exclusively"],
    answer: 1 },

  { id: 87, category: "Parallel Processing",
    q: "A multiprocessor system in which all processors share a single, unified memory address space is called:",
    options: ["A distributed memory system", "A shared-memory (symmetric) multiprocessor", "A SIMD array processor", "A Harvard architecture system"],
    answer: 1 },

  { id: 88, category: "Parallel Processing",
    q: "Cache coherence problems arise in multiprocessor systems because:",
    options: ["Each processor has no cache at all", "Multiple processors may hold copies of the same memory block, which can become inconsistent after updates", "Main memory is too slow to be used", "Instructions cannot be cached"],
    answer: 1 },

  { id: 89, category: "Parallel Processing",
    q: "MIMD (Multiple Instruction, Multiple Data) systems are characterized by:",
    options: ["All processors executing the same instruction on different data", "Multiple autonomous processors executing different instructions on different data simultaneously", "A single processor executing multiple instructions sequentially", "The absence of any interconnection network"],
    answer: 1 },

  { id: 90, category: "Parallel Processing",
    q: "In a distributed-memory multiprocessor system, processors typically communicate via:",
    options: ["A shared bus only", "Message passing over an interconnection network", "Direct shared registers", "They cannot communicate at all"],
    answer: 1 },

  { id: 91, category: "Parallel Processing",
    q: "Amdahl's Law is used to:",
    options: ["Calculate the maximum theoretical speedup achievable by parallelizing a portion of a task", "Determine the size of a cache", "Calculate memory access time", "Design instruction pipelines"],
    answer: 0 },

  { id: 92, category: "Parallel Processing",
    q: "According to Amdahl's Law, the speedup of a program is fundamentally limited by:",
    options: ["The clock speed of the processor only", "The fraction of the program that must execute sequentially (cannot be parallelized)", "The amount of cache memory available", "The number of registers in the CPU"],
    answer: 1 },

  /* ---------- PERFORMANCE METRICS ---------- */
  { id: 93, category: "Performance Metrics",
    q: "CPI stands for:",
    options: ["Cycles Per Instruction", "Computer Processing Index", "Cache Performance Indicator", "Clock Pulse Interval"],
    answer: 0 },

  { id: 94, category: "Performance Metrics",
    q: "The basic CPU performance equation states that execution time is proportional to:",
    options: ["Instruction count × CPI × Clock cycle time", "Instruction count ÷ CPI", "Clock cycle time only", "Cache size × CPI"],
    answer: 0 },

  { id: 95, category: "Performance Metrics",
    q: "MIPS (Million Instructions Per Second) is a metric that measures:",
    options: ["Memory capacity", "Processor instruction execution rate", "Disk transfer speed", "Network bandwidth"],
    answer: 1 },

  { id: 96, category: "Performance Metrics",
    q: "A major drawback of using MIPS to compare different processors is that:",
    options: ["It cannot be calculated for any processor", "It does not account for differences in instruction complexity or workload across architectures", "It only applies to RISC processors", "It measures memory latency, not performance"],
    answer: 1 },

  { id: 97, category: "Performance Metrics",
    q: "Clock cycle time and clock frequency are related as:",
    options: ["Clock cycle time = Clock frequency", "Clock cycle time = 1 / Clock frequency", "Clock cycle time = Clock frequency squared", "They are unrelated"],
    answer: 1 },

  { id: 98, category: "Performance Metrics",
    q: "Benchmark programs are used in performance evaluation to:",
    options: ["Replace the need for a compiler", "Provide standardized workloads for comparing the performance of different systems", "Increase the clock speed of a processor", "Eliminate the need for cache memory"],
    answer: 1 },

  { id: 99, category: "Performance Metrics",
    q: "If a processor's clock speed increases but its CPI also increases proportionally, the overall execution time will:",
    options: ["Decrease significantly", "Remain roughly the same", "Always double", "Become impossible to calculate"],
    answer: 1 },

  { id: 100, category: "Performance Metrics",
    q: "Throughput, in the context of processor performance, refers to:",
    options: ["The time taken to execute a single instruction", "The number of tasks or instructions completed per unit of time", "The size of the instruction set", "The number of registers available"],
    answer: 1 },

];

if (typeof module !== "undefined") { module.exports = QUESTIONS; }
