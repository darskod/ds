const DSA_THEORY = {
  "singly": {
    "title": {
      "uz": "Bir boğlamli röyxat (Singly Linked List)"
    },
    "concept": {
      "uz": "Bir boğlamli röyxat — har bir elementi (tugun/node) özida qiymat (data) va keyingi elementga körsatkiçni (next pointer) saqlaydigan çiziqli dinamik ma'lumotlar tuzilmasidir. Massivdan farqli ölaroq, elementlar xotirada ketma-ket joylaşişi şart emas; har bir tugun dinamik xotiradan (Heap) alohida ajratiladi."
    },
    "applications": {
      "uz": "1. Xotira hajmi oldindan noma'lum bölgan dinamik röyxatlarni yaratişda.\n2. Boşqa ma'lumotlar tuzilmalari (Stek, Navbat, Xeş-jadvallarda zanjirlaş) asosiy bazasi sifatida.\n3. Xotiraning ketma-ket (uzluksiz) bölmagan böş kataklaridan maksimal darajada unumli foydalanişda."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Röyxat boşiga element qöşiş va oliş O(1) özgarmas vaqt oladi. Oxiriga qöşiş yoki ixtiyoriy elementni qidiriş butun röyxat böylab siljişni talab qilgani uçun O(n) vaqt oladi."
      }
    },
    "steps": {
      "uz": [
        "Yangi element uçun dinamik xotiradan `Node` ajratiladi va unga qiymat yoziladi.",
        "Boşiga qöşişda: `newNode->next = head; head = newNode;` amali bajariladi.",
        "Oxiriga qöşişda: `head`dan boşlab `curr->next == nullptr` bölgunça siljib, sönggi körsatkiç yangi tugunga ulanadi.",
        "Öçirişda: topilgan tugunning körsatkiçi çetlab ötiladi va `delete` bilan xotira tozalanadi."
      ]
    },
    "pros": {
      "uz": [
        "Ölçami çeklanmagan, dinamik kengayadi",
        "Boşiga element qöşiş O(1) çaqmoqdek tez",
        "Xotirani oldindan behuda zaxiralamaydi"
      ]
    },
    "cons": {
      "uz": [
        "Indeks orqali töğridan-töğri kiriş (random access) yöq",
        "Har bir tugun uçun körsatkiç xotirasi (pointer overhead) talab qilinadi",
        "Faqat bir tomonga (oldinga) harakatlaniş mumkin"
      ]
    }
  },
  "doubly": {
    "title": {
      "uz": "Ikki boğlamli röyxat (Doubly Linked List)"
    },
    "concept": {
      "uz": "Ikki boğlamli röyxat — har bir tuguni öz qiymatidan taşqari ikkita körsatkiç saqlaydigan tuzilma: keyingi tugunga (`next`) va oldingi tugunga (`prev`). Bu röyxat böylab ham oldinga, ham orqaga erkin harakatlaniş (bidirectional traversal) imkonini beradi."
    },
    "applications": {
      "uz": "1. Veb-brauzerlar tarixi (\"Oldinga\" va \"Orqaga\" tugmalari boşqaruvi).\n2. Musiqa va media pleyerlarda treklar röyxati (oldingi/keyingi qöşiq).\n3. Matn muharrirlari (kursor boşqaruvi va tahrirlaş buferi).\n4. LRU Cache (Eng kam işlatilgan keş) algoritmlarida O(1) da tugunlarni köçiriş."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Boşiga va oxiriga qöşiş/öçiriş O(1) vaqt oladi. Berilgan körsatkiçli tugunni öçiriş ham O(1), çunki oldingi tugun körsatkiçi allaqaçon mavjud."
      }
    },
    "steps": {
      "uz": [
        "Yangi `DlistNode` yaratilib `data`, `prev`, `next` initsializatsiya qilinadi.",
        "Boşiga qöşişda: `newNode->next = head; head->prev = newNode; head = newNode;`.",
        "Örtaga qöşişda: törtta körsatkiç yangilanadi (`newNode->next`, `newNode->prev`, `curr->next`, `curr->next->prev`).",
        "Öçirişda: qöşni tugunlar töğridan-töğri bir-biriga boğlanadi va xotira ozod etiladi."
      ]
    },
    "pros": {
      "uz": [
        "Ikkala yönalişda (oldinga va orqaga) ötiş imkoniyati",
        "Tugun öçiriş tezroq (oldingi tugunni qidiriş şart emas)",
        "Oxiridan boşlab qidiriş mumkin"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun 2 ta körsatkiç saqlagani uçun köproq xotira sarflaydi",
        "Körsatkiçlarni yangilaş algoritmi köproq e'tibor talab qiladi"
      ]
    }
  },
  "static_stack": {
    "title": {
      "uz": "Statik massiv asosidagi stek (Static Array Stack)"
    },
    "concept": {
      "uz": "Stek — LIFO (Last-In, First-Out: \"Oxirgi kirgan — birinçi çiqadi\") tamoyiliga asoslangan çeklangan kirişli çiziqli töplamdir. Statik massiv asosidagi stekda xotira kompilyatsiya vaqtida qat'iy ölçamda ajratiladi va barça amallar `top` indeksi orqali bajariladi."
    },
    "applications": {
      "uz": "1. Mikrokontrollerlar va çeklangan xotirali mikrotizimlar (Embedded C).\n2. Stek çuqurligi aniq va qat'iy çegaralangan real vaqt tizimlari (RTOS).\n3. Algoritmik ifodalarni baholaş va tekşiriş (qavslar balansi)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(CAPACITY)",
      "notes": {
        "uz": "Barça asosiy amallar (Push, Pop, Peek, IsEmpty, IsFull) doimiy O(1) özgarmas vaqt oladi. Xotira oldindan zaxiralangan."
      }
    },
    "steps": {
      "uz": [
        "Boşlanğiç holatda `top = -1` belgilanadi.",
        "Push(x): `top == MAX - 1` ekanligi tekşiriladi; agar tölmagan bölsa `top++` va `arr[top] = x`.",
        "Pop(): `top == -1` (böşlik) tekşiriladi; agar element bölsa `val = arr[top]` olinadi va `top--`.",
        "Peek(): eng yuqoridagi `arr[top]` qiymati öçirmasdan qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Barça amallar kafolatlangan O(1) tezlikda",
        "Dinamik xotira ajratiş (overhead) yöq",
        "Xotira fragmentatsiyasi sodir bölmaydi"
      ]
    },
    "cons": {
      "uz": [
        "Siğimi qat'iy çeklangan (Stack Overflow xavfi)",
        "Böş qolgan kataklar uçun xotira behuda band böladi"
      ]
    }
  },
  "dynamic_stack": {
    "title": {
      "uz": "Dinamik massiv asosidagi stek (Dynamic Array Stack)"
    },
    "concept": {
      "uz": "Dinamik massiv asosidagi stek — xotirani heapda saqlovçi va massiv tölib qolganda öz siğimini avtomatik 2 barobarga kengaytiruvçi (double capacity) moslaşuvçan LIFO tuzilmasi. C++ dagi `std::vector` aynan şu tamoyilda işlaydi."
    },
    "applications": {
      "uz": "1. Dasturiy ta'minotlarda \"Undo/Redo\" (Bekor qiliş/Qaytariş) jurnallari.\n2. Dasturiy ta'minot kompilyatorlarida sintaksis tahlili va qavslar mosligi.\n3. Arifmetik ifodalarni hisoblaş (Shunting-yard algoritmi)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Push amali örtaça (amortizatsiyalangan) O(1) vaqt oladi. Faqat siğim tölib 2 barobar oşiriş va elementlarni köçiriş paytida bir martalik O(n) vaqt talab etiladi."
      }
    },
    "steps": {
      "uz": [
        "Boşlanğiç `capacity = 1` yoki kiçik son bilan massiv yaratiladi.",
        "Push paytida agar `top == capacity - 1` bölsa, `capacity * 2` ölçamli yangi massiv ajratiladi.",
        "Eski elementlar yangi massivga köçiriladi va eski xotira tozalanadi (`delete[]`).",
        "Yangi element joylaştiriladi va `top++` qilinadi."
      ]
    },
    "pros": {
      "uz": [
        "Elementlar soni oldindan çeklanmagan",
        "Keş xotira (CPU cache) bilan a'lo darajada moslaşadi",
        "Amortizatsiyalangan O(1) yuqori tezlik"
      ]
    },
    "cons": {
      "uz": [
        "Xotirani 2 barobar oşiriş paytida bir martalik keçikiş O(n)",
        "Hajmi oşganda xotiraning ma'lum qismi zaxirada qoladi"
      ]
    }
  },
  "linked_stack": {
    "title": {
      "uz": "Röyxat asosidagi stek (Linked List Stack)"
    },
    "concept": {
      "uz": "Röyxat asosidagi stek — bir boğlamli röyxat tugunlari orqali qurilgan LIFO tuzilmasi. Har bir yangi element röyxat boşiga qöşiladi (`top`), oliş amali ham aynan birinçi tugundan bajariladi. Heç qanday massiv ölçamini qayta özgartiriş talab etilmaydi."
    },
    "applications": {
      "uz": "1. Operatsion tizimlarda xotira bloklari fragmentatsiyalaşgan şaroitlarda çaqiruvlar steki.\n2. Rekursiv algoritmlarni çeksiz xotira imkoniyati bilan iterativ modellaştiriş.\n3. Har bir amali qat'iy keçikişsiz (zero-latency spike) bölişi talab etiladigan tizimlar."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Har bitta Push va Pop amali har doim qat'iy O(1) vaqt oladi, heç qanday massiv kengayişi yoki köçirişlar bölmaydi."
      }
    },
    "steps": {
      "uz": [
        "Push(x): Yangi tugun yaratiladi: `Node *newNode = new Node{x, top}; top = newNode;`.",
        "Pop(): `Node *temp = top; val = temp->data; top = top->next; delete temp;`.",
        "Peek(): `top->data` tekşiriladi.",
        "Tozalaş: röyxat töliq böşagunça ketma-ket `Pop` qilinadi."
      ]
    },
    "pros": {
      "uz": [
        "Har bir Push amali aniq O(1) (keçikişlarsiz)",
        "Faqat mavjud elementlar soniça xotira ajratiladi",
        "Oldindan siğim belgilaş talab etilmaydi"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun uçun qöşimça körsatkiç xotirasi sarflanadi",
        "Keş lokalligi massivga nisbatan pastroq"
      ]
    }
  },
  "static_queue": {
    "title": {
      "uz": "Statik siklik navbat (Static Circular Queue)"
    },
    "concept": {
      "uz": "Statik siklik navbat — FIFO (First-In, First-Out: \"Birinçi kirgan — birinçi çiqadi\") tamoyilida işlovçi, massiv oxiriga yetganda indeksni modul arifmetikasi (`(rear + 1) % size`) orqali yana 0-öringa aylantiruvçi halqasimon buferdir. Bu oddiy massivli navbatdagi elementlarni suriş muammosini töliq yöqotadi."
    },
    "applications": {
      "uz": "1. Printerga yuborilgan hujjatlar navbati (Print Spooler).\n2. CPU jarayonlarini rejalaştiriş (Round Robin algoritmi).\n3. Tarmoq routerlarida paketlar buferi va audio/video oqimini buferlaş."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(CAPACITY)",
      "notes": {
        "uz": "Enqueue (qöşiş) va Dequeue (oliş) amallari qat'iy O(1) özgarmas vaqtda bajariladi."
      }
    },
    "steps": {
      "uz": [
        "Boşlanğiç holatda `front = 0`, `rear = -1`, `count = 0`.",
        "Enqueue(x): `count == capacity` (Queue Overflow) tekşiriladi; `rear = (rear + 1) % capacity; arr[rear] = x; count++;`.",
        "Dequeue(): `count == 0` (Queue Underflow) tekşiriladi; `val = arr[front]; front = (front + 1) % capacity; count--;`.",
        "Front(): `arr[front]` öçirmasdan köriladi."
      ]
    },
    "pros": {
      "uz": [
        "Doimiy O(1) yuqori tezlik",
        "Xotirani suriş (shifting) talab qilinmaydi",
        "Qat'iy xotira sarfi"
      ]
    },
    "cons": {
      "uz": [
        "Hajmi çeklangan (Queue Overflow xavfi)",
        "Massiv siğimi oldindan belgilanişi şart"
      ]
    }
  },
  "dynamic_queue": {
    "title": {
      "uz": "Dinamik siklik navbat (Dynamic Circular Queue)"
    },
    "concept": {
      "uz": "Dinamik siklik navbat — siklik bufer tamoyilida işlaydi, ammo massiv tölgan paytda siğimini 2 barobar oşirib, elementlarni yangi massivga tartib bilan qayta köçiradi. Bu siğim çeklovini yöqotadi."
    },
    "applications": {
      "uz": "1. Serverlarda kiruvçi HTTP sörovlar navbati.\n2. Xabarlar brokerlari (RabbitMQ, Kafka) buferlari.\n3. Asinxron JavaScript Event Loop hodisalar navbati."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Enqueue örtaça O(1) amortizatsiyalangan tezlikda işlaydi. Qayta ölçaş paytida O(n) vaqt sarflanadi."
      }
    },
    "steps": {
      "uz": [
        "Navbat tölganda (`count == capacity`), yangi `2 * capacity` massiv ajratiladi.",
        "`front`dan boşlab `count` ta element yangi massivning 0 dan boşlanuvçi kataklariga köçiriladi.",
        "`front = 0`, `rear = count - 1` qilinadi va eski xotira öçiriladi.",
        "Yangi element navbat oxiriga qöşiladi."
      ]
    },
    "pros": {
      "uz": [
        "Hajmi çeklanmagan, dinamik kengayadi",
        "Doimiy yuqori örtaça tezlik O(1)",
        "Keş-xotiraga mos keluvçi massiv tuzilmasi"
      ]
    },
    "cons": {
      "uz": [
        "Kengayiş paytida O(n) keçikiş yuzaga keladi",
        "Qayta joylaştiriş kodi murakkabroq"
      ]
    }
  },
  "linked_queue": {
    "title": {
      "uz": "Röyxat asosidagi navbat (Linked List Queue)"
    },
    "concept": {
      "uz": "Boğlamli röyxatli navbat — `front` (boşi) va `rear` (oxiri) körsatkiçlariga ega bölgan bir boğlamli röyxat. Yangi elementlar har doim `rear` körsatkiçi orqali röyxat oxiriga qöşiladi, navbatdan çiqariş esa `front` orqali boşidan amalga oşiriladi."
    },
    "applications": {
      "uz": "1. Kenglik böyiça qidiruv (BFS - Breadth-First Search) algoritmlarida çöqqilar navbati.\n2. Operatsion tizim semaforlari va bloklangan jarayonlar kutiş zanjiri.\n3. Har bir element qöşilişi aniq va bir xil vaqt olişi lozim bölgan real-time tizimlar."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Ikkala amal (Enqueue va Dequeue) kafolatlangan O(1) vaqtda bajariladi."
      }
    },
    "steps": {
      "uz": [
        "Enqueue(x): `Node *newNode = new Node{x, nullptr};` yaratiladi.",
        "Agar navbat böş bölsa, `front = rear = newNode;` böladi.",
        "Aks holda `rear->next = newNode; rear = newNode;` qilinadi.",
        "Dequeue(): `temp = front; front = front->next; delete temp;`."
      ]
    },
    "pros": {
      "uz": [
        "Har bir amal qat'iy O(1) (keçikişlarsiz)",
        "Oldindan xotira zaxiralaş talab etilmaydi",
        "Çeksiz hajm"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun uçun pointer xotirasi sarfi",
        "Keş lokalligi massivga nisbatan pastroq"
      ]
    }
  },
  "deque": {
    "title": {
      "uz": "Dek (Double-ended Queue)"
    },
    "concept": {
      "uz": "Dek — elementlarni ikkala tomondan ham (boşidan ham, oxiridan ham) qöşiş va olib taşlaş imkonini beruvçi ikki tomonlama navbatdir (`push_front`, `push_back`, `pop_front`, `pop_back`). U bir vaqtning özida ham Stek, ham Navbat vazifasini töliq bajara oladi."
    },
    "applications": {
      "uz": "1. Köp yadroli tizimlarda işlarni öğirlaş algoritmi (Work-stealing scheduler).\n2. Siljuvçi darça maksimumini topiş (Sliding Window Maximum algoritmi: O(n)).\n3. Matn palindromligini tekşiriş.\n4. Brauzer navigatsiya keşining ikki tomonlama buferi."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Barça 4 ta asosiy amal (ikkala tomonga qöşiş va oliş) doimiy O(1) vaqtda bajariladi."
      }
    },
    "steps": {
      "uz": [
        "PushFront(x): `front = (front - 1 + capacity) % capacity; arr[front] = x;`.",
        "PushBack(x): `rear = (rear + 1) % capacity; arr[rear] = x;`.",
        "PopFront(): `front = (front + 1) % capacity;`.",
        "PopBack(): `rear = (rear - 1 + capacity) % capacity;`."
      ]
    },
    "pros": {
      "uz": [
        "Ikkala tomondan ham O(1) amallar",
        "Stek va Navbatni töliq almaştira oladigan universal tuzilma",
        "Sliding window masalalarida tengsiz"
      ]
    },
    "cons": {
      "uz": [
        "Indekslar hisob-kitobi va körsatkiçlar logikasi murakkabroq",
        "Xotira boşqaruvi oddiy navbatga qaraganda köproq resurs oladi"
      ]
    }
  },
  "bubble": {
    "title": {
      "uz": "Pufakçali saralaş (Bubble Sort)"
    },
    "concept": {
      "uz": "Pufakçali saralaş — qöşni elementlarni juft-juft taqqoslab, agar çapdagi element öngdagidan katta bölsa ularning örnini almaştiruvçi oddiy saralaş algoritmidir. Natijada har bir ötişda eng katta element suv tubidan kötarilayotgan havo pufakçasi kabi massiv oxiriga borib joylaşadi."
    },
    "applications": {
      "uz": "1. Dasturlaş asoslari va algoritmik tahlilni örgatişda ta'limiy körgazma sifatida.\n2. Elementlar soni juda kam bölgan (n <= 10) sodda skriptlar.\n3. Algoritm barqarorligi (stability) tuşunçasini amalda körsatiş."
    },
    "complexity": {
      "timeBest": "O(n²)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Klassik versiyada massiv allaqaçon saralangan bölsa ham n(n-1)/2 ta soliştirişni oxirigaça bajaradi. Qöşimça xotira talab qilmaydi (joyida saralaş)."
      }
    },
    "steps": {
      "uz": [
        "Taşqi sikl `i = 0` dan `n - 1` gaça ötadi.",
        "Içki sikl `j = 0` dan `n - i - 1` gaça qöşni juftliklarni soliştiradi.",
        "Agar `A[j] > A[j + 1]` bölsa, ularning örni almaştiriladi (`swap`).",
        "Har bir taşqi qadam yakunida bitta eng katta element oxirgi töğri örnini egallaydi."
      ]
    },
    "pros": {
      "uz": [
        "Tuşuniş va kodlaş juda oson",
        "Qöşimça xotira mutlaqo talab qilmaydi O(1)",
        "Barqaror (Stable) — teng elementlar tartibi buzilmaydi"
      ]
    },
    "cons": {
      "uz": [
        "Katta massivlarda nihoyatda sekin O(n²)",
        "Ortiqça taqqoslaşlar soni juda köp"
      ]
    }
  },
  "bubbleOptimized": {
    "title": {
      "uz": "Yaxşilangan pufakçali saralaş (Optimized Bubble Sort)"
    },
    "concept": {
      "uz": "Yaxşilangan pufakçali saralaş — bitta ötiş (pass) davomida heç qanday almaştiriş bajarilmasa (`swapped == false`), massiv allaqaçon töliq saralangan deb topib, siklni darhol töxtatuvçi moslaşuvçan (adaptive) algoritm. Bu saralangan töplamda tezlikni O(n) çiziqli vaqtgaça qisqartiradi."
    },
    "applications": {
      "uz": "1. Ma'lumotlar töplami allaqaçon saralanganligini tekşiriş va yakuniy tartibga soliş.\n2. Faqat 1-2 ta elementi notöğri turgan deyarli saralangan massivlarni tartiblaş."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Eng yaxşi holatda (massiv allaqaçon saralangan bölsa) atigi bitta ötiş bajarilib O(n) vaqtda tugaydi. Örtaça va eng yomon holatda baribir O(n²)."
      }
    },
    "steps": {
      "uz": [
        "Har bir taşqi qadam boşida `bool swapped = false;` örnatiladi.",
        "Içki siklda agar juftlik almaşsa, `swapped = true;` qilinadi.",
        "Içki sikl tugagaç, agar `swapped == false` bölsa, `break` orqali töxtatiladi.",
        "Massiv saralangan holatga kelişi bilan ortiqça bosqiçlar taşlab ketiladi."
      ]
    },
    "pros": {
      "uz": [
        "Saralangan massivda O(n) aqlbovar qilmas tezlik",
        "Moslaşuvçan (Adaptive) xususiyatga ega",
        "Barqaror (Stable) va xotirada joyida işlaydi O(1)"
      ]
    },
    "cons": {
      "uz": [
        "Teskari yoki aralaş massivlarda baribir O(n²) sekin işlaydi"
      ]
    }
  },
  "selection": {
    "title": {
      "uz": "Tanlaş böyiça saralaş (Selection Sort)"
    },
    "concept": {
      "uz": "Tanlaş böyiça saralaş — har bir bosqiçda saralanmagan qismdan eng kiçik (minimal) elementni qidirib topib, uni saralanmagan qismning boşidagi element bilan almaştiruvçi algoritm. Uning öziga xos xususiyati şundaki, u butun saralaş davomida eng kam sondagi örin almaştiriş (swap: köpi bilan n marta) bajaradi."
    },
    "applications": {
      "uz": "1. Xotiraga yoziş amallari (Flash memory, EEPROM write cycle) juda qimmat yoki resursni yeydigan qurilmalarda.\n2. Kiçik fayllar va özgaruvçilar almaşinuvi minimal bölişi talab etilgan örinlar."
    },
    "complexity": {
      "timeBest": "O(n²)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Har doim n(n-1)/2 ta taqqoslaş bajaradi. Ammo almaştirişlar (swaps) soni aniq O(n) bilan çeklangan."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gaça boriladi; joriy `minIdx = i` deb olinadi.",
        "`j = i + 1` dan `n` gaça elementlar içidan eng kiçigi qidiriladi.",
        "Agar yangi minimal topilsa, `minIdx` yangilanadi.",
        "Sikl yakunida `A[i]` bilan `A[minIdx]` almaştiriladi (`swap`)."
      ]
    },
    "pros": {
      "uz": [
        "Xotiraga yoziş amallari soni minimal (jami köpi bilan n ta swap)",
        "Qöşimça xotira talab qilmaydi O(1)",
        "Kiçik töplamlarda sodda va işonçli"
      ]
    },
    "cons": {
      "uz": [
        "Hatto saralangan massivda ham O(n²) vaqt oladi",
        "Barqaror emas (Unstable) — teng elementlar tartibi buzilişi mumkin"
      ]
    }
  },
  "insertion": {
    "title": {
      "uz": "Joylaştiriş böyiça saralaş (Insertion Sort)"
    },
    "concept": {
      "uz": "Joylaştiriş böyiça saralaş — karta öyinida qöldagi kartalarni tartiblaşga öxşaydi. Har bir yangi element olinib (`key`), özidan çapda joylaşgan allaqaçon saralangan qismdagi mos örniga surib joylaştiriladi. Kiçik massivlar va jonli ma'lumotlar oqimida eng samarali algoritmdir."
    },
    "applications": {
      "uz": "1. Kiçik massivlar (n <= 32 yoki 64) uçun dunyodagi eng tez saralaş algoritmi.\n2. C++ `std::sort` (Introsort) va Python/Java `Arrays.sort` (Timsort) aynan kiçik bölaklarda Insertion Sortdan foydalanadi!\n3. Jonli oqimda (online stream) ma'lumotlar birin-ketin kelib turganda."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Massiv saralangan bölsa O(n) vaqt oladi. Kiçik töplamlarda juda kam doimiy koeffitsiyentga (constant factor) ega bölgani uçun Quick Sortdan ham tez işlaydi."
      }
    },
    "steps": {
      "uz": [
        "`i = 1` dan `n - 1` gaça ötiladi; joriy element `key = A[i]` saqlanadi.",
        "`j = i - 1` qilinadi.",
        "`j >= 0` va `A[j] > key` bölganda, `A[j]` bir katak öngga suriladi (`A[j + 1] = A[j]; j--;`).",
        "`A[j + 1] = key;` qilib element özining böşatilgan örniga qöyiladi."
      ]
    },
    "pros": {
      "uz": [
        "Kiçik va deyarli saralangan töplamlarda eng yuqori tezlik",
        "Barqaror (Stable) va xotirada joyida işlaydi O(1)",
        "Onlayn algoritm: yangi ma'lumotlarni kelişi bilan tartiblaydi"
      ]
    },
    "cons": {
      "uz": [
        "Katta teskari massivlarda juda köp surişlar talab qilinadi O(n²)"
      ]
    }
  },
  "shell": {
    "title": {
      "uz": "Şell saralaşi (Shell Sort)"
    },
    "concept": {
      "uz": "Şell saralaşi — Donald Şell (1959) tomonidan yaratilgan bölib, Joylaştiriş saralaşining uzoq masofali umumlaştirilişidir. Uzoqdagi elementlar ma'lum qadam oraliği (gap: h = n/2, h/4, ..., 1) bilan guruhlanib taqqoslanadi. Har bosqiçda massiv qisman saralanadi va sönggi h=1 qadamida oddiy Insertion Sort juda kam surişlar bilan saralaşni yakunlaydi."
    },
    "applications": {
      "uz": "1. Operativ xotirasi (RAM) qat'iy çeklangan mikrokontrollerlar va örnatilgan tizimlar.\n2. Rekursiya steki tölib ketişi (Stack Overflow) xavfi bölgan apparat drayverlari.\n3. Örta ölçamdagi ma'lumotlar uçun qöşimça xotirasiz O(1) yuqori tezlik kerak bölganda."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n^1.3) .. O(n log² n)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Vaqt murakkabligi tanlangan qadamlar ketma-ketligiga (gap sequence) bevosita boğliq. Hibbard yoki Sedgewick qadamlarida eng yomon holat O(n^(4/3)) gaça yaxşilanadi."
      }
    },
    "steps": {
      "uz": [
        "Boşlanğiç oraliq qadam tanlanadi: `gap = n / 2`.",
        "Massiv `gap` oraliqdagi mustaqil guruhlarga ajratiladi va ularda Insertion sort bajariladi.",
        "Oraliq kamaytiriladi: `gap /= 2` (yoki Sedgewick qadamlari).",
        "`gap == 1` bölganda yakuniy deyarli saralangan töplam nozik tartibga keltiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Qöşimça xotira mutlaqo talab qilmaydi O(1)",
        "Rekursiyasiz, oddiy algoritmlardan (Bubble, Selection) bir neça barobar tez",
        "Kod hajmi juda ixçam"
      ]
    },
    "cons": {
      "uz": [
        "Barqaror emas (Unstable)",
        "Tezligi qadamlar ketma-ketligi (gap sequence) tanloviga juda boğliq"
      ]
    }
  },
  "quick": {
    "title": {
      "uz": "Tezkor saralaş (Quick Sort)"
    },
    "concept": {
      "uz": "Tezkor saralaş — C.A.R. Hoare (1960) tomonidan kaşf etilgan, \"Bölib taşla va hukmronlik qil\" (Divide and Conquer) tamoyiliga asoslangan jahondagi eng tezkor saralaş algoritmlaridan biridir. Massivdan bitta tayanç element (pivot) tanlanadi, kiçiklari çapga, kattalari öngga ajratiladi (Partition), söngra qismlar rekursiv saralanadi."
    },
    "applications": {
      "uz": "1. Dasturlaş tillarining asosiy saralaş kutubxonalari (C++ `std::sort`, C `qsort`, Java ibtidoiy turlar saralaşi).\n2. Katta hajmdagi ma'lumotlarni operativ xotirada tezkor saralaş.\n3. Linux yadrosi va operatsion tizimlarning içki ma'lumotlar jadvallari."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n log n)",
      "timeWorst": "O(n²)",
      "space": "O(log n)",
      "notes": {
        "uz": "Örtaça holatda eng tez algoritm. Eng yomon holat O(n²) faqat pivot har doim eng çekka (min yoki max) element bölib qolganda yuz beradi (buni median-of-three yoki random pivot bilan bartaraf etiladi)."
      }
    },
    "steps": {
      "uz": [
        "Massivdan tayanç element (`pivot`) tanlanadi.",
        "Partition: pivotdan kiçik elementlar çapga, kattalari öngga suriladi; pivot özining yakuniy örniga joylaşadi.",
        "Pivotdan çapdagi qism rekursiv `QuickSort(low, p - 1)` qilinadi.",
        "Pivotdan öngdagi qism rekursiv `QuickSort(p + 1, high)` qilinadi."
      ]
    },
    "pros": {
      "uz": [
        "Amaliyotda eng yuqori saralaş tezligi",
        "Protsessor keş-xotirasi (CPU cache) bilan a'lo darajada işlaydi",
        "Qöşimça massiv talab qilmaydi (joyida saralaş)"
      ]
    },
    "cons": {
      "uz": [
        "Eng yomon holatda O(n²) ga tuşişi mumkin",
        "Barqaror emas (Unstable)"
      ]
    }
  },
  "counting": {
    "title": {
      "uz": "Sanaş böyiça saralaş (Counting Sort)"
    },
    "concept": {
      "uz": "Sanaş böyiça saralaş — Harold H. Seward (1954) tomonidan yaratilgan bölib, elementlarni özaro taqqoslamasdan (Non-comparison) çiziqli vaqtda O(n + k) saralaydigan maxsus algoritm. U har bir qiymat massivda neça marta uçraşini (frequency count) hisoblab, töplangan sonlar asosida elementlarni töğridan-töğri öz örniga yozadi."
    },
    "applications": {
      "uz": "1. Qiymatlar diapazoni kiçik bölgan butun sonlarni saralaş (masalan, yoşlar 0–120, test ballari 0–100).\n2. Radix Sort (poyezd saralaşi) algoritmining asosiy içki dvigateli sifatida.\n3. Tasvirlarni qayta işlaşda piksellar yorqinligi va rang kanallarini (0–255) gistogramma böyiça saralaş."
    },
    "complexity": {
      "timeBest": "O(n + k)",
      "timeAvg": "O(n + k)",
      "timeWorst": "O(n + k)",
      "space": "O(n + k)",
      "notes": {
        "uz": "Taqqoslaşga asoslangan algoritmlarning O(n log n) nazariy çegarasini yorib ötib, O(n) çiziqli vaqtda işlaydi (k — elementlarning maksimal qiymati)."
      }
    },
    "steps": {
      "uz": [
        "Massivdagi maksimal qiymat `maxVal = k` topiladi.",
        "`k + 1` ölçamli sanaş massivi `Count[k + 1]` yaratilib, har bir qiymat uçraşi sanaladi.",
        "`Count` massivida prefiks yiğindi (kumulyativ yiğindi) hisoblanadi.",
        "Asl massiv orqadan oldinga aylanib çiqilib, elementlar `Output` massiviga barqaror yoziladi."
      ]
    },
    "pros": {
      "uz": [
        "Çiziqli vaqt O(n + k) — taqqoslaş algoritmlaridan ança tez",
        "Töliq barqaror (Stable)",
        "Kiçik diapazonli butun sonlar uçun eng optimal yeçim"
      ]
    },
    "cons": {
      "uz": [
        "Faqat butun sonlar uçun işlaydi",
        "Agar k juda katta bölsa (masalan, k = 10⁹) ulkan xotira talab qiladi"
      ]
    }
  },
  "merge": {
    "title": {
      "uz": "Birlaştiriş orqali saralaş (Merge Sort)"
    },
    "concept": {
      "uz": "Birlaştiriş orqali saralaş — John von Neumann (1945) tomonidan taklif etilgan. \"Bölib taşla va hukmronlik qil\" usulida işlaydi: massiv bittadan element qolgunça teng ikkiga bölinadi, söngra ikkita saralangan qism bitta yangi tartiblangan massivga birlaştiriladi (Merge). U har qanday şaroitda qat'iy kafolatlangan O(n log n) tezlikni beradi."
    },
    "applications": {
      "uz": "1. Taşqi saralaş (External Sorting): Operativ xotiraga siğmaydigan gigabaytlab diskdagi fayllarni saralaş.\n2. Boğlangan röyxatlarni (Linked Lists) saralaş (tasodifiy kiriş talab qilmagani uçun).\n3. Java va Python ning standart ob'ektlarni saralaş dvigateli (Timsort asosi).\n4. Barqarorlik (Stability) qat'iy talab etiladigan ma'lumotlar bazasi sörovlari."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n log n)",
      "timeWorst": "O(n log n)",
      "space": "O(n)",
      "notes": {
        "uz": "Har qanday holatda (eng yaxşi, örtaça va hatto teskari massivda ham) qat'iy O(n log n) tezlikni kafolatlaydi. Yordamçi O(n) xotira talab etiladi."
      }
    },
    "steps": {
      "uz": [
        "Massiv örtasi topiladi: `mid = low + (high - low) / 2`.",
        "Çap yarmi rekursiv saralanadi: `MergeSort(low, mid)`.",
        "Öng yarmi rekursiv saralanadi: `MergeSort(mid + 1, high)`.",
        "`Merge`: Ikkala saralangan yarimta taqqoslanib bitta yagona massivga birlaştiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Kafolatlangan O(n log n) tezlik — yomon holatda sekinlaşiş yöq",
        "Töliq barqaror (Stable)",
        "Boğlangan röyxatlar va diskdagi ulkan ma'lumotlar uçun a'lo tanlov"
      ]
    },
    "cons": {
      "uz": [
        "Qöşimça O(n) xotira talab qiladi (yordamçi massiv kerak)"
      ]
    }
  },
  "factorial": {
    "title": {
      "uz": "Faktorial rekursiyasi (Factorial)"
    },
    "concept": {
      "uz": "Rekursiya — funksiyaning öz-özini töğridan-töğri yoki bilvosita çaqirişidir. Faktorial n! = n * (n - 1)! formulasi asosida rekursiv ifodalanadi. Baza şarti (Base Case: 0! = 1 va 1! = 1) bölişi şart, aks holda funksiya çeksiz çaqirilib Call Stack tölib ketadi (Stack Overflow)."
    },
    "applications": {
      "uz": "1. Kombinatorika, ehtimollar nazariyasi va permutatsiyalarni hisoblaş.\n2. Kompyuter fanida Call Stack va funksiya çaqiruvlari arxitekturasini örganiş.\n3. Rekursiv mantiq va baza şartini tuşuniş uçun poydevor."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "n ta çaqiruv bajariladi, xotirada n ta stek freymi (call stack depth) saqlanadi."
      }
    },
    "steps": {
      "uz": [
        "Baza şarti tekşiriladi: agar `n <= 1` bölsa, `1` qaytariladi.",
        "Aks holda `n * Factorial(n - 1)` rekursiv çaqiriladi.",
        "Call Stack da çaqiruvlar zanjiri baza şartigaça tuşadi.",
        "Orqaga qaytişda (Unwinding) har bir qadam natijalari köpaytirilib yuqoriga qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Matematik formulaga töliq mos keluvçi ixçam va öqilişi oson kod"
      ]
    },
    "cons": {
      "uz": [
        "Katta n da Call Stack tölib ketişi (Stack Overflow) xavfi mavjud",
        "Iterativ siklga nisbatan funksiya çaqiruv qöşimça sarflari bor"
      ]
    }
  },
  "fibonacci": {
    "title": {
      "uz": "Fibonaççi sonlari (Fibonacci)"
    },
    "concept": {
      "uz": "Fibonaççi ketma-ketligi — har bir keyingi son özidan oldingi ikki sonning yiğindisiga teng bölgan qator: F(n) = F(n-1) + F(n-2), bunda F(0) = 0, F(1) = 1. Oddiy rekursiv çaqiruv tarmoqlanuvçi binar daraxt hosil qiladi va takroriy hisoblaşlar tufayli eksponentsial O(2ⁿ) vaqt oladi."
    },
    "applications": {
      "uz": "1. Dinamik dasturlaş (DP) va keşlaştiriş (Memoization) zaruratini isbotlovçi klassik namuna.\n2. Tabiatdagi biologik ösiş modellari va Oltin kesim nisbatlari.\n3. Fibonaççi qidiruvi (Fibonacci Search) va ma'lumotlar tuzilmalari (Fibonacci Heap)."
    },
    "complexity": {
      "timeBest": "O(2ⁿ)",
      "timeAvg": "O(2ⁿ)",
      "timeWorst": "O(2ⁿ)",
      "space": "O(n)",
      "notes": {
        "uz": "Oddiy rekursiyada bir xil F(k) qiymatlari millionlab marta qayta hisoblanadi (O(2ⁿ)). Memoizatsiya bilan esa O(n) ga tuşadi."
      }
    },
    "steps": {
      "uz": [
        "Baza şartlari: agar `n == 0` bölsa 0, `n == 1` bölsa 1 qaytariladi.",
        "Aks holda ikkita tarmoq çaqiriladi: `Fib(n - 1) + Fib(n - 2)`.",
        "Çaqiruvlar binar daraxt hosil qilib pastga qarab kengayadi.",
        "Barça natijalar yiğilib yuqoriga qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Matematik ta'rifni sodda körsatadi",
        "Daraxtsimon rekursiyaning vizual namunasidir"
      ]
    },
    "cons": {
      "uz": [
        "Juda sekin O(2ⁿ), n > 40 da dastur qotib qoladi",
        "Köp marotaba bir xil ortiqça hisoblaşlar"
      ]
    }
  },
  "hanoi": {
    "title": {
      "uz": "Xanoy minoralari (Tower of Hanoi)"
    },
    "concept": {
      "uz": "Xanoy minoralari — fransuz matematigi Eduar Lyuka (1883) tomonidan öylab topilgan maşhur matematik boşqotirma. n ta diskni A sterjendan C sterjenga B yordamçi sterjeni orqali köçiriş kerak. Qoidalar: bir vaqtda faqat 1 ta disk köçiriladi va heç qaçon kattaroq disk kiçigining ustiga qöyilişi mumkin emas."
    },
    "applications": {
      "uz": "1. Rekursiv tafakkur va muammoni qismlarga bölib yeçişni örgatiş.\n2. Ma'lumotlarni zaxiralaş tizimlarida lentalar va disklarni almaştiriş jadvallari (Grandfather-Father-Son backup).\n3. Psixologik neyrologik testlar (miya rejalaştiriş qobiliyatini tekşiriş)."
    },
    "complexity": {
      "timeBest": "O(2ⁿ)",
      "timeAvg": "O(2ⁿ)",
      "timeWorst": "O(2ⁿ)",
      "space": "O(n)",
      "notes": {
        "uz": "Minimal harakatlar soni aniq 2ⁿ - 1 taga teng. Rekursiya çuqurligi esa n ta freym (O(n))."
      }
    },
    "steps": {
      "uz": [
        "Baza şarti: agar `n == 1` bölsa, diskni töğridan-töğri A dan C ga köçiriş.",
        "1-qadam: Yuqoridagi `n - 1` ta diskni A dan B ga C orqali köçiriş (`Hanoi(n - 1, A, C, B)`).",
        "2-qadam: Eng katta n-çi diskni A dan C ga köçiriş.",
        "3-qadam: B dagi `n - 1` ta diskni B dan C ga A orqali köçiriş (`Hanoi(n - 1, B, A, C)`)."
      ]
    },
    "pros": {
      "uz": [
        "Murakkab boşqotirmani atigi 3 qator kod bilan töliq va optimal yeçadi",
        "Rekursiyaning kuçi va gözalligini namoyon etadi"
      ]
    },
    "cons": {
      "uz": [
        "Disklar soni oşişi bilan qadamlar geometrik tezlikda köpayadi (masalan, n=64 bölsa butun koinot umridan köp vaqt oladi)"
      ]
    }
  },
  "bst": {
    "title": {
      "uz": "Binar qidiruv daraxti (Binary Search Tree - BST)"
    },
    "concept": {
      "uz": "Binar qidiruv daraxti (BST) — har bir tugunning çap farzandi qiymati özidan kiçik (`left < root`), öng farzandi qiymati esa özidan katta (`right > root`) bölgan ierarxik tartiblangan daraxtdir. Bu xususiyat töplamdan istalgan elementni örtaça O(log n) logarifmik vaqtda tezkor qidiriş, qöşiş va öçiriş imkonini beradi."
    },
    "applications": {
      "uz": "1. Doimiy özgarib turuvçi dinamik töplamlarda tezkor qidiruv va tartibli saqlaş.\n2. C++ `std::set`, `std::map`, Java `TreeSet`, `TreeMap` (balanslangan Qizil-qora daraxtlar asosi).\n3. Ma'lumotlar bazasi B-Tree va B+Tree indekslarining poydevori."
    },
    "complexity": {
      "timeBest": "O(log n)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Balanslangan daraxtda amallar balandlik böyiça O(log n) vaqt oladi. Eng yomon holat O(n) faqat elementlar allaqaçon saralangan holda kiritilib daraxt bitta töğri çiziqqa (röyxatga) aylanib qolganda yuz beradi."
      }
    },
    "steps": {
      "uz": [
        "Ildizdan (`root`) boşlanadi.",
        "Qöşilayotgan qiymat joriy tugun bilan soliştiriladi: kiçik bölsa çapga, katta bölsa öngga ötiladi.",
        "Böş körsatkiç (`nullptr`) topilganda yangi `Node` ulanadi.",
        "Öçirişda: 0 bolali bölsa öçiriladi, 1 bolali bölsa bola bilan almaştiriladi, 2 bolali bölsa öng tomondagi eng kiçik (Inorder Successor) bilan örin almaşadi."
      ]
    },
    "pros": {
      "uz": [
        "Dinamik töplamlarda O(log n) tezkor qidiruv, qöşiş va öçiriş",
        "Elementlar har doim tartibli holatda saqlanadi",
        "Inorder aylaniş orqali ösiş tartibidagi saralangan röyxat olinadi"
      ]
    },
    "cons": {
      "uz": [
        "Balanslanmasa bir çiziqqa degradatsiyaga uçrab O(n) ga aylanadi (AVL yoki RB-Tree kerak)",
        "Xotirada ikkita körsatkiç (left, right) saqlaş talab etiladi"
      ]
    }
  },
  "traversal": {
    "title": {
      "uz": "Daraxtni aylanib çiqiş (Tree Traversals)"
    },
    "concept": {
      "uz": "Daraxtni aylanib çiqiş — binar daraxtdagi barça tugunlarni aniq tartib bilan bir martadan ziyorat qiliş jarayonidir. Asosiy turlari: Inorder (Çap, Ildiz, Öng — BST da ösiş tartibida çiqaradi), Preorder (Ildiz, Çap, Öng — nusxalaş va saqlaş uçun), Postorder (Çap, Öng, Ildiz — öçiriş va ifodalar uçun), Level-order (BFS — qatlamlar böyiça)."
    },
    "applications": {
      "uz": "1. Inorder: BST elementlarini saralangan tartibda ekranga çiqariş.\n2. Preorder: Daraxt tuzilmasini faylga saqlaş (serialization) va nusxasini yaratiş.\n3. Postorder: Daraxt tugunlarini xotiradan tozalaş (delete tree) va matematik ifodalar daraxtini hisoblaş.\n4. Level-order: Tarmoqlar va qatlamlarni kenglik böyiça vizualizatsiya qiliş."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(h)",
      "notes": {
        "uz": "Barça n ta tugun bir martadan aylanib çiqiladi (O(n)). Rekursiya steki balandlik h ga teng (O(log n) dan O(n) gaça)."
      }
    },
    "steps": {
      "uz": [
        "Inorder(node): Inorder(node->left) -> Print(node) -> Inorder(node->right).",
        "Preorder(node): Print(node) -> Preorder(node->left) -> Preorder(node->right).",
        "Postorder(node): Postorder(node->left) -> Postorder(node->right) -> Print(node).",
        "Level-order: Navbatga (Queue) ildiz qöyiladi, navbatdan olinib bolalari navbatga kiritiladi."
      ]
    },
    "pros": {
      "uz": [
        "Daraxtdagi har qanday ma'lumotni töliq qamrab oladi",
        "Har xil vazifalar uçun turli aylaniş ketma-ketliklari mavjud"
      ]
    },
    "cons": {
      "uz": [
        "Çuqur daraxtlarda rekursiya steki tölib ketişi mumkin (iterativ stek bilan bartaraf etiladi)"
      ]
    }
  },
  "linear": {
    "title": {
      "uz": "Çiziqli qidiruv (Linear Search)"
    },
    "concept": {
      "uz": "Çiziqli qidiruv — massiv yoki röyxat elementlarini boşidan oxirigaça birma-bir qidirilayotgan qiymat bilan ketma-ket soliştirib çiquvçi eng sodda qidiruv algoritmidir. Massivning saralangan bölişini talab qilmaydi."
    },
    "applications": {
      "uz": "1. Kiçik töplamlarda (n <= 20) bir martalik tezkor qidiruv.\n2. Tartiblanmagan ixtiyoriy röyxatlar va boğlangan röyxatlarda qidiriş.\n3. Har bir element har xil xususiyatga ega bölgan murakkab ob'ektlar qidiruvi."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Eng yaxşi holatda qidirilayotgan element 1-örinda topiladi O(1). Örtaça va eng yomon holatda butun massivni körib çiqiş talab etiladi O(n)."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gaça sikl boşlanadi.",
        "`A[i] == target` ekanligi soliştiriladi.",
        "Agar teng bölsa, qidiruv töxtatilib `i` indeksi qaytariladi.",
        "Oxirigaça topilmasa, `-1` (topilmadi) qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Massivning saralangan bölişi şart emas",
        "Har qanday ma'lumotlar tuzilmasida işlaydi",
        "Kodi nihoyatda sodda"
      ]
    },
    "cons": {
      "uz": [
        "Katta hajmdagi töplamlarda juda sekin O(n)"
      ]
    }
  },
  "binary": {
    "title": {
      "uz": "Binar qidiruv (Binary Search)"
    },
    "concept": {
      "uz": "Binar qidiruv — faqat saralangan massivlarda işlovçi yuqori samarali algoritm. Har bir qadamda qidiruv sohasining örtadagi elementi (`mid`) tekşiriladi: agar u qidirilayotgan songa teng bölsa qidiruv tugaydi; kiçik bölsa çap yarmi, katta bölsa öng yarmi taşlab yuborilib, qidiruv maydoni har qadamda roppa-rosa 2 barobarga qisqartiriladi."
    },
    "applications": {
      "uz": "1. Katta ma'lumotlar bazalarida indekslar böyiça qidiruv.\n2. Luğatlarda sözlarni çaqmoqdek tez topiş.\n3. Git tizimida `git bisect` — xatolik paydo bölgan commitni binar qidiruv bilan topiş.\n4. Matematik tenglamalarning ildizlarini aniqlaş (biseksiya usuli)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(log n)",
      "space": "O(1)",
      "notes": {
        "uz": "1 million elementdan bor-yöği 20 ta qadamda, 1 milliard elementdan esa atigi 30 ta qadamda qidirilayotgan qiymatni topadi!"
      }
    },
    "steps": {
      "uz": [
        "`low = 0`, `high = n - 1` çegaralari örnatiladi.",
        "Sikl: `low <= high` bölganda `mid = low + (high - low) / 2` hisoblanadi.",
        "Agar `A[mid] == target` bölsa, `mid` indeksi qaytariladi.",
        "Agar `A[mid] < target` bölsa: `low = mid + 1` (öng yarmi); aks holda `high = mid - 1` (çap yarmi)."
      ]
    },
    "pros": {
      "uz": [
        "Aql bovar qilmas logarifmik O(log n) yuqori tezlik",
        "Qöşimça xotira talab qilmaydi O(1) (iterativ)",
        "Katta hajmdagi töplamlarda tengsiz samaradorlik"
      ]
    },
    "cons": {
      "uz": [
        "Massiv mutlaqo oldindan saralangan bölişi şart",
        "Boğlangan röyxatlarda işlamaydi (indeks bilan örtaga kirib bölmaydi)"
      ]
    }
  },
  "trie": {
    "title": {
      "uz": "Trie (Prefiks daraxti)"
    },
    "concept": {
      "uz": "Trie (Prefiks daraxti) — René de la Briandais (1959) va Edward Fredkin (1960) tomonidan taklif etilgan no-binar daraxt tuzilmasi. Unda kalitlar (sözlar) butunligiça emas, balki belgilar böyiça ketma-ket qirralarda saqlanadi. Har bir umumiy prefiksli sözlar umumiy yöldan foydalanadi, har bir tugun esa `isEndOfWord` bayroğiga ega böladi."
    },
    "applications": {
      "uz": "1. Qidiruv tizimlarida avtomatik töldiriş (Google Autocomplete / Search Suggestions).\n2. Matn muharrirlarida imlo tekşiruvi (Spell Checking) va luğat qidiruvi.\n3. Mobil telefonlardagi T9 klaviatura va kontaktlar qidiruvi.\n4. IP tarmoq marşrutlaş jadvallari (Longest Prefix Matching)."
    },
    "complexity": {
      "timeBest": "O(L)",
      "timeAvg": "O(L)",
      "timeWorst": "O(L)",
      "space": "O(ALPHABET * L * N)",
      "notes": {
        "uz": "Sözni qidiriş va qöşiş vaqti faqat söz uzunligi L ga boğliq! Luğatda 10 ta söz bormi yoki 1 milliard söz bormi, qidiruv baribir bir xil O(L) soniyada bajariladi."
      }
    },
    "steps": {
      "uz": [
        "Boşlanğiç `root` böş tugunidan boşlanadi.",
        "Sözning har bir harfi uçun bolalar röyxatida mos tugun bor-yöqligi tekşiriladi.",
        "Agar tugun bölmasa, yangi `TrieNode` yaratiladi.",
        "Sözning sönggi harfiga kelganda tugunning `isEndOfWord = true` belgilanadi."
      ]
    },
    "pros": {
      "uz": [
        "Qidiriş vaqti luğat hajmiga mutlaqo boğliq emas: faqat O(L)",
        "Prefiks böyiça qidiruv va avto-töldiriş uçun jahondagi eng qulay tuzilma",
        "Umumiy prefiksga ega sözlarni bitta yölda saqlaydi"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugunda alifbo ölçamidagi körsatkiçlar massivi (masalan 26 ta) bölgani sababli köproq xotira sarflaydi"
      ]
    }
  },
  "chaining": {
    "title": {
      "uz": "Xeşlaş: Zanjirlaş usuli (Chaining)"
    },
    "concept": {
      "uz": "Xeşlaş — ixtiyoriy kalitni xeş-funksiya (h(key) = key % M) orqali massiv indeksiga aylantirib, elementlarni örtaça O(1) özgarmas vaqtda topiş usulidir. Agar ikkita turli kalit bir xil indeksga tuşib qolsa (kolliziya / collision), zanjirlaş usulida öşa katakda bir boğlamli röyxat (linked list) oçilib, elementlar zanjir körinişida ulab qöyiladi."
    },
    "applications": {
      "uz": "1. Dasturlaş tillaridagi tezkor töplam va luğatlar (C++ `unordered_map`, Java `HashMap`, Python `dict`, JS `Map`).\n2. Ma'lumotlar bazalarida indeksatsiya va tezkor kalit-qiymat keşlar (Redis, Memcached).\n3. Kompilyatorlarda simvollar jadvali (Symbol Table) va özgaruvçilarni qidiriş."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(M + n)",
      "notes": {
        "uz": "Yaxşi xeş-funksiya bilan qidiriş, qöşiş va öçiriş örtaça O(1) vaqt oladi. Eng yomon holat O(n) barça elementlar bitta katakka tuşib qolgandagina yuz beradi."
      }
    },
    "steps": {
      "uz": [
        "Kalit uçun xeş indeksi hisoblanadi: `idx = hash(key) % table_size`.",
        "Qöşiş: `table[idx]` boşidagi boğlangan röyxatga yangi tugun qöşiladi.",
        "Qidiriş: `table[idx]` zanjiri böylab siljib qidirilayotgan kalit topiladi.",
        "Öçiriş: zanjirdagi mos tugun röyxatdan uzilib xotirasi ozod etiladi."
      ]
    },
    "pros": {
      "uz": [
        "Örtaça O(1) aql bovar qilmas çaqmoqdek tezlik",
        "Jadval tölib ketganda ham yangi elementlarni qabul qila oladi",
        "Kolliziyalarni oddiy va işonçli hal qiladi"
      ]
    },
    "cons": {
      "uz": [
        "Yomon xeş-funksiya tanlansa zanjirlar uzayib ketadi va tezlik O(n) ga tuşadi",
        "Körsatkiçlar (pointers) uçun qöşimça xotira sarflanadi"
      ]
    }
  },
  "adj_matrix": {
    "title": {
      "uz": "Graflar: Qöşnilik matritsasi (Adjacency Matrix)"
    },
    "concept": {
      "uz": "Qöşnilik matritsasi — graf çöqqilari orasidagi boğliqlikni ifodalovçi V x V ölçamli ikki ölçovli massivdir (matritsa). Agar u va v çöqqilar orasida qirra mavjud bölsa M[u][v] = 1, aks holda 0 böladi. Vaznli graflarda 1 örniga qirra vazni yoziladi."
    },
    "applications": {
      "uz": "1. Ziç graflar (Dense Graphs — qirralar soni juda köp bölgan tizimlar).\n2. Şaharlararo töğridan-töğri reyslar va yöllar boğliqligini bir zumda O(1) da tekşiriş.\n3. Floyd-Varşall kabi barça juftliklar orasidagi eng qisqa yölni topuvçi matritsaviy algoritmlar."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(V²)",
      "notes": {
        "uz": "Ikki çöqqi tutaşganligini tekşiriş yoki qirra qöşiş qat'iy O(1) vaqt oladi. Ammo xotira sarfi V² katakçani talab qiladi."
      }
    },
    "steps": {
      "uz": [
        "`V x V` ölçamli 2D matritsa e'lon qilinadi va 0 lar bilan töldiriladi.",
        "Qirra qöşişda: `M[u][v] = 1;` (yönaltirilmagan graf bölsa `M[v][u] = 1;`).",
        "Qirra öçirişda: `M[u][v] = 0;`.",
        "Tutaşlikni tekşiriş: `M[u][v] == 1` şarti bir zumda tekşiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Ikki çöqqi orasida qirra borligini tekşiriş O(1) özgarmas tezlikda",
        "Matritsali operatsiyalar va grafik algoritmlar uçun juda qulay"
      ]
    },
    "cons": {
      "uz": [
        "Siyrak graflarda (qirralar kam bölganda) ulkan xotira sarfi O(V²)",
        "Yangi çöqqi qöşiş butun matritsani qayta ölçaşni talab qiladi"
      ]
    }
  },
  "adj_list": {
    "title": {
      "uz": "Graflar: Qöşnilik röyxati (Adjacency List)"
    },
    "concept": {
      "uz": "Qöşnilik röyxati — grafning har bir çöqqisi uçun unga qöşni bölgan barça çöqqilar röyxatini saqlovçi juda tejamkor reprezentatsiyadir. Amaliyotdagi deyarli barça real graflar siyrak (Sparse) bölgani sababli, u xotiradan optimal O(V + E) hajmda foydalanadi."
    },
    "applications": {
      "uz": "1. Ijtimoiy tarmoqlar (Facebook, Telegram döstlik aloqalari — milliardlab foydalanuvçilar).\n2. Veb-sahifalar internet graflari va giperhavolalar tarmoği.\n3. Kenglik (BFS) va Çuqurlik (DFS) böyiça qidiruv algoritmlarining eng optimal bazasi."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(deg(V))",
      "timeWorst": "O(V)",
      "space": "O(V + E)",
      "notes": {
        "uz": "Xotira sarfi böyiça eng mukammal tuzilma O(V + E). Çöqqining barça qöşnilarini aylanib çiqiş çöqqi darajasiga (degree) boğliq."
      }
    },
    "steps": {
      "uz": [
        "`vector<int> adj[V];` massivi yaratiladi.",
        "Qirra qöşiş: `adj[u].push_back(v);` (yönaltirilmagan bölsa `adj[v].push_back(u);`).",
        "Qöşnilarni köriş: `for (int neighbor : adj[u])` orqali töğridan-töğri ötiladi.",
        "Xotira faqat mavjud qirralar soniça ajratiladi."
      ]
    },
    "pros": {
      "uz": [
        "Öta tejamkor xotira sarfi O(V + E)",
        "Çöqqining barça qöşnilarini bir zumda aylanib çiqiş imkoniyati",
        "Yangi çöqqi va qirralarni dinamik qöşiş oson"
      ]
    },
    "cons": {
      "uz": [
        "Ikki çöqqi orasida qirra borligini tekşiriş qöşnilar röyxatini körişni talab qiladi O(deg(V))"
      ]
    }
  },
  "bfs": {
    "title": {
      "uz": "Kenglik böyiça qidiriş (Breadth-First Search - BFS)"
    },
    "concept": {
      "uz": "Kenglik böyiça qidiriş (BFS) — boşlanğiç çöqqidan çiqib, avval uning bevosita 1-darajali qöşnilarini, söngra 2-darajali qöşnilarini tölqinsimon (qatlam-qatlam) ziyorat qiluvçi algoritm. U Navbat (Queue) va `visited` massividan foydalanadi hamda vaznsiz grafda har doim eng qisqa yölni kafolatlaydi."
    },
    "applications": {
      "uz": "1. Vaznsiz grafda eng qisqa yölni topiş (GPS xaritalar, eng kam ötişli marşrutlar).\n2. Ijtimoiy tarmoqlarda döstlarni tavsiya qiliş (Siz tanigan odamlar — 6 daraja ajraliş qoidasi).\n3. P2P fayl almaşiş tarmoqlarida yaqin tugunlarni qidiriş.\n4. Veb-kroulerlar (Google qidiruv botlari sahifalarni qatlamma-qatlam indekslaşi)."
    },
    "complexity": {
      "timeBest": "O(V + E)",
      "timeAvg": "O(V + E)",
      "timeWorst": "O(V + E)",
      "space": "O(V)",
      "notes": {
        "uz": "Qöşnilik röyxati bilan butun graf O(V + E) vaqtda aylanib çiqiladi. Navbatda köpi bilan O(V) ta çöqqi saqlanadi."
      }
    },
    "steps": {
      "uz": [
        "Boşlanğiç çöqqi navbatga (`queue`) qöşiladi va `visited[start] = true` qilinadi.",
        "Navbat böşagunça sikl aylanadi: `curr = queue.front(); queue.pop();`.",
        "`curr` ning barça qöşnilari körib çiqiladi.",
        "Agar qöşni ziyorat qilinmagan bölsa: `visited[neighbor] = true; queue.push(neighbor);`."
      ]
    },
    "pros": {
      "uz": [
        "Vaznsiz grafda har doim eng qisqa yölni kafolatlaydi",
        "Heç qaçon çeksiz sikllarda qolib ketmaydi",
        "Qatlamlar böyiça tahlil qiliş uçun eng zör vosita"
      ]
    },
    "cons": {
      "uz": [
        "Katta tarmoqlarda navbat xotirasi (RAM) köp joy talab qiladi O(V)"
      ]
    }
  },
  "dfs": {
    "title": {
      "uz": "Çuqurlik böyiça qidiriş (Depth-First Search - DFS)"
    },
    "concept": {
      "uz": "Çuqurlik böyiça qidiriş (DFS) — tanlangan yönaliş böylab iloji boriça eng çuqur çöqqigaça kirib boruvçi algoritm. Boşi berk köçaga borganda esa orqaga qaytadi (Backtracking) va boşqa tarmoqlarni örganadi. Stek (Stack) yoki funksiya rekursiyasidan foydalanadi."
    },
    "applications": {
      "uz": "1. Labirintdan çiqiş yölini topiş (Maze solving) va boşqotirmalar yeçimi.\n2. Graflarda sikllarni aniqlaş (Cycle detection).\n3. Topologik saralaş (Topological Sort — loyiha vazifalari va dasturiy paketlar boğliqliklarini tartiblaş).\n4. Boğliqlik komponentlarini (Connected Components) aniqlaş."
    },
    "complexity": {
      "timeBest": "O(V + E)",
      "timeAvg": "O(V + E)",
      "timeWorst": "O(V + E)",
      "space": "O(V)",
      "notes": {
        "uz": "Vaqt murakkabligi O(V + E). Xotira sarfi faqat eng çuqur yöldagi rekursiya steki balandligi bilan çeklanadi O(V)."
      }
    },
    "steps": {
      "uz": [
        "Joriy çöqqi `visited[u] = true` qilinadi.",
        "`u` ning har bir qöşnisi `v` körib çiqiladi.",
        "Agar `v` ziyorat qilinmagan bölsa, rekursiv `DFS(v)` çaqiriladi.",
        "Barça qöşnilar örganib bölingaç, orqaga qaytiladi (Backtrack)."
      ]
    },
    "pros": {
      "uz": [
        "Xotira sarfi BFS ga qaraganda kamroq (faqat bitta yöl çuqurligi saqlanadi)",
        "Sikllarni, köpriklarni va boğliqliklarni topişda tengsiz",
        "Topologik saralaşning yuragi"
      ]
    },
    "cons": {
      "uz": [
        "Eng qisqa yölni kafolatlamaydi (juda uzoq aylanma yöldan borişi mumkin)",
        "Çuqur graflarda rekursiya steki tölib ketişi mumkin"
      ]
    }
  },
  "linear_ordered": {
    "title": {
      "uz": "Tartiblangan çiziqli qidiruv (Ordered Linear Search)"
    },
    "concept": {
      "uz": "Massiv ösiş tartibida saralangan bölsa, joriy A[i] elementi qidirilayotgan qiymatdan katta bölişi bilanoq qidiruv erta töxtatiladi, çunki undan keyingi barça elementlar yanada kattaroq böladi."
    },
    "applications": {
      "uz": "1. Katta bölinmagan kiçik saralangan massivlarda qidiruv.\n2. Binar qidiruv xarajatlari kiritilişi noörin bölgan juda qisqa röyxatlarda.\n3. Oqimli ma'lumotlarda tartibli keluvçi qiymatlarni erta tekşiriş."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Oddiy çiziqli qidiruvga qaraganda örtaça taqqoslaşlar soni taxminan 2 baravar kamayadi (element yöq bölsa örtaça n/2 ta tekşiriş)."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gaça sikl yurgiziladi.",
        "Agar `A[i] > target` bölsa: darhol `-1` qaytariladi (erta töxtaş).",
        "Agar `A[i] == target` bölsa: `i` indeksi qaytariladi.",
        "Sikl yakunlansa: `-1` qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Element mavjud bölmagan holatlarda erta töxtaydi va vaqtni tejaydi",
        "Amalga oşirişi nihoyatda oson va yengil"
      ]
    },
    "cons": {
      "uz": [
        "Massiv albatta saralangan bölişi şart",
        "Katta hajmdagi töplamlarda baribir O(n) vaqt talab qiladi"
      ]
    }
  },
  "binary_rec": {
    "title": {
      "uz": "Binar qidiruv - rekursiv (Recursive Binary Search)"
    },
    "concept": {
      "uz": "Binar qidiruvning 'bölib taşla va hukmronlik qil' (divide-and-conquer) printsipiga asoslangan rekursiv şakli. Har bir çaqiriqda massivning tegişli yarmi rekursiv ravişda qisqarib boradi."
    },
    "applications": {
      "uz": "1. Matematik ta'riflar va ilmiy algoritmlarda qidiruv.\n2. Rekursiv daraxt tuzilmalari va rekursiv ma'lumotlar bilan işlaşda.\n3. Funksional dasturlaş paradigmalarida."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(log n)",
      "space": "O(log n)",
      "notes": {
        "uz": "Iterativ usuldan farqli ravişda çaqiruvlar steki (call stack) uçun O(log n) xotira sarflaydi."
      }
    },
    "steps": {
      "uz": [
        "Bazaviy şart: agar `low > high` bölsa, `-1` qaytariladi (topilmadi).",
        "`mid = (low + high) / 2` hisoblanadi.",
        "Agar `A[mid] == target` bölsa, `mid` qaytariladi.",
        "Agar `A[mid] < target` bölsa: `BinarySearchRec(A, mid + 1, high, target)` çaqiriladi.",
        "Aks holda: `BinarySearchRec(A, low, mid - 1, target)` çaqiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Kod matematik jihatdan ixçam, nafis va tuşunişga oson",
        "Katta töplamlarda nihoyatda tez: O(log n)"
      ]
    },
    "cons": {
      "uz": [
        "Çaqiruvlar steki xotirasini egallaydi O(log n)",
        "Rekursiya xarajatlari iterativ siklga nisbatan biroz yuqoriroq"
      ]
    }
  },
  "interpolation": {
    "title": {
      "uz": "Interpolyatsion qidiriş (Interpolation Search)"
    },
    "concept": {
      "uz": "Binar qidiruvning intellektual takomillaşgan turi. Har doim örtadan emas, qidirilayotgan qiymat kattaligiga qarab telefon kitobidan qidirgandek mutanosib pozitsiyani (mid) hisoblaydi: mid = low + (high-low) * (target-A[low]) / (A[high]-A[low])."
    },
    "applications": {
      "uz": "1. Qiymatlari bir tekis (uniform) taqsimlangan ulkan saralangan massivlar.\n2. Telefon daftarçalari, indeksli jadvallar va luğatlar.\n3. Vaqt böyiça ketma-ket yozilgan sensor ma'lumotlari tahlili."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log log n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Bir tekis taqsimotda Binar qidiruvdan ham ança tez: O(log log n)! Faqat qiymatlar eksponentsial yoki keskin notekis tarqalganida O(n) ga tuşişi mumkin."
      }
    },
    "steps": {
      "uz": [
        "Qidiruv oraliği: `low = 0`, `high = n - 1`.",
        "`target` `A[low]` va `A[high]` oraliğidaligi tekşiriladi.",
        "Interpolyatsiya formulasi orqali `mid` baholanadi.",
        "Agar `A[mid] == target` bölsa: `mid` qaytariladi.",
        "Agar `A[mid] < target` bölsa: `low = mid + 1`, aks holda `high = mid - 1` qilib takrorlanadi."
      ]
    },
    "pros": {
      "uz": [
        "Bir tekis taqsimlangan katta töplamlarda O(log log n) - binar qidiruvdan ham tez",
        "Katta hajmdagi raqamli ma'lumotlarda eng optimal yondaşuv"
      ]
    },
    "cons": {
      "uz": [
        "Har qadamda hisoblaş formulasi (köpaytiriş, böliş) murakkabroq",
        "Notekis taqsimlangan ma'lumotlarda O(n) gaça sekinlaşişi mumkin"
      ]
    }
  },
  "open_addressing": {
    "title": {
      "uz": "Xeşlaş: Oçiq adreslaş usuli (Linear Probing)"
    },
    "concept": {
      "uz": "Oçiq adreslaş (Open Addressing) usulida barça elementlar töğridan-töğri xeş-jadvalning özida saqlanadi (qöşimça zanjir yoki röyxat oçilmaydi). Agar element tuşişi kerak bölgan h(x) = x % tableSize katak band bölsa (kolliziya yuz bersa), keyingi kataklar ketma-ket (çiziqli: (h + i) % tableSize) tekşirilib, birinçi böş katakka joylaştiriladi. Jadval tölib qolsa (trials == tableSize), element qöşilmaydi."
    },
    "applications": {
      "uz": "1. Xotira keşini (CPU Cache) maksimal darajada tejovçi va körsatkiçlarga sarflanadigan ortiqça xotirani talab qilmaydigan tizimlar.\n2. Elementlar soni oldindan ma'lum bölgan qat'iy ölçamli yuqori unumli tizimlar (Embedded tizimlar, tarmoq marşrutizatorlari).\n3. Tezkor kalit-qiymat xotiralari va set/dict amallari (Python zamonaviy dict içki arxitekturasi oçiq adreslaşga asoslangan)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(M)",
      "notes": {
        "uz": "Yuklama koeffitsiyenti (Load Factor α = n / tableSize) 0.7 dan past bölsa, qöşiş va qidiriş örtaça O(1) vaqt oladi. Jadval tölişi bilan klasterlaniş (Primary Clustering) tufayli tezlik O(n) gaça tüşişi mumkin."
      }
    },
    "steps": {
      "uz": [
        "Xeş indeks hisoblanadi: h = key % tableSize.",
        "Tekşiriş: hashtable[h] böşmi? Böş bölsa element şu katakka joylanadi.",
        "Kolliziya: Agar katak band bölsa, keyingi indeksga ötiladi: h = (h + 1) % tableSize.",
        "Qidiriş: h dan başlab kataklar ketma-ket tekşiriladi; element topilsa muvaffaqiyat, böş katak uçrasa element mavjud emas.",
        "Jadval tölişi: Agar trials == tableSize bölsa, jadval töla (No place) va element qabul qilinmaydi."
      ]
    },
    "pros": {
      "uz": [
        "Körsatkiçlar (pointers) va boğlangan röyxatlar uçun ortiqça xotira sarflanmaydi",
        "Keş xotiraga juda mos (ketma-ket massiv joylaşuvi sababli CPU Cache dan maksimal foydalanadi)",
        "Tuzilişi va dasturiy kodi juda ixçam va sodda"
      ]
    },
    "cons": {
      "uz": [
        "Birlamçi klasterlaniş (Primary Clustering) xavfi: band kataklar ketma-ket joylaşib qidirişni sekinlaştiradi",
        "Jadval ölçami qat'iy çeklangan — tölib qolganda yangi element qabul qilolmaydi",
        "Elementni öçiriş amali maxsus belgilarni (tombstone) talab qiladi"
      ]
    }
  },
  "dijkstra": {
    "title": {
      "uz": "Deykstra algoritmi (Dijkstra's Algorithm)"
    },
    "concept": {
      "uz": "Deykstra algoritmi — vaznli grafda bitta boşlanğiç tugundan boşqa barça tugunlargaça bölgan eng qisqa (eng arzon) masofalarni topuvçi maşhur oçköz (greedy) algoritmdir. Algoritm har bir qadamda körilmagan tugunlar orasidan joriy masofasi eng kiçigini tanlaydi va uning qöşnilari orqali masofalarni böşaştiradi (relaxation: dist[v] = min(dist[v], dist[u] + weight)). Muhim şart: qirralar vazni manfiy bölmasligi kerak (w >= 0)."
    },
    "applications": {
      "uz": "1. GPS navigatsiya tizimlari va xaritalarda optimal yönalişni hisoblaş (Google Maps, Waze, Yandex Maps).\n2. Kompyuter tarmoqlarida paketlarni marşrutlaş protokollari (OSPF — Open Shortest Path First, IS-IS).\n3. Logistika, parvozlar jadvali va telekommunikatsiya tarmoqlarida minimal xarajatli yöllarni aniqlaş."
    },
    "complexity": {
      "timeBest": "O((V + E) log V)",
      "timeAvg": "O((V + E) log V)",
      "timeWorst": "O((V + E) log V)",
      "space": "O(V + E)",
      "notes": {
        "uz": "Prioritetli navbat (std::priority_queue / min-heap) yordamida vaqt murakkabligi O((V + E) log V) ni taşkil etadi. Agar oddiy massiv bilan bajarilsa O(V^2) böladi."
      }
    },
    "steps": {
      "uz": [
        "Boşlanğiç tugun s masofasi dist[s] = 0, qolgan barça tugunlar masofasi çeksizlik (INF) deb belgilanadi.",
        "Barça tugunlar körilmagan (unvisited) töplamga kiritiladi.",
        "Körilmagan tugunlar orasidan masofasi eng kiçik bölgan u tuguni tanlanadi.",
        "u ning har bir qöşnisi v uçun böşaştiriş amali bajariladi: agar dist[u] + w(u, v) < dist[v] bölsa, dist[v] yangilanadi va prev[v] = u belgilanadi.",
        "u tuguni körilgan deb belgilanadi va jarayon barça tugunlar körilgunça takrorlanadi."
      ]
    },
    "pros": {
      "uz": [
        "Manfiy bölmagan qirrali graflarda optimal eng qisqa yölni kafolatlangan holda topadi",
        "Prioritetli navbat bilan juda yuqori tezlikda işlaydi",
        "Bitta boşlanğiç nuqtadan barça tugunlarga masofalarni birdaniga hisoblaydi"
      ]
    },
    "cons": {
      "uz": [
        "Manfiy vaznli qirralar (negative edge weights) bölganda notöğri natija beradi (bunday holda Bellman-Ford kerak)",
        "Katta ölçamli ziç graflarda xotira va prioritetli navbat operatsiyalari talab etiladi"
      ]
    }
  },
  "floyd_warshall": {
    "title": {
      "uz": "Floyd-Varşall algoritmi (All-Pairs Shortest Path)"
    },
    "concept": {
      "uz": "Floyd-Varşall algoritmi — yönaltirilgan yoki yönaltirilmagan vaznli grafda barça juft tugunlar orasidagi eng qisqa masofalarni (All-Pairs Shortest Paths) topuvçi dinamik dasturlaş algoritmidir. Asosiy ğoya: har bir oraliq k tugun uçun i dan j gaça bölgan yöl k orqali ötsa qisqaradimi yoki yöqmi tekşiriladi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]). Qirralar vazni manfiy bölişi mumkin, lekin manfiy sikl (negative cycle) bölmasligi kerak."
    },
    "applications": {
      "uz": "1. Tarmoqlarda barça tugunlararo töliq masofalar matritsasini bir marta hisoblab qöyiş.\n2. Graflarda transitiv yopilişni (Transitive Closure / Roy-Warshall algoritmi) aniqlaş.\n3. Grafda manfiy sikl (negative weight cycle) bor-yöqligini tekşiriş (d[i][i] < 0 bölsa).\n4. Şaharlararo barça transport masofalari jadvalini tuziş."
    },
    "complexity": {
      "timeBest": "O(V^3)",
      "timeAvg": "O(V^3)",
      "timeWorst": "O(V^3)",
      "space": "O(V^2)",
      "notes": {
        "uz": "Uçta içma-iç sikl sababli har doim O(V^3) vaqt oladi. Xotira matritsa uçun O(V^2)."
      }
    },
    "steps": {
      "uz": [
        "Masofalar matritsasi d[V][V] yaratiladi: agar i dan j ga qirra bölsa d[i][j] = vazn, öziga masofa d[i][i] = 0, qolganlar çeksizlik (INF).",
        "Oraliq tugun k ni 0 dan V-1 gaça özgartiruvçi taşqi sikl boşlanadi.",
        "Boşlanğiç i va oxirgi j tugunlar böyiça içki sikllarda taqqoslanadi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
        "Agar d[i][k] != INF va d[k][j] != INF bölsa va ularning yiğindisi d[i][j] dan kiçik bölsa, d[i][j] yangilanadi.",
        "3 ta sikl yakunlangaç, d matritsasi barça juftliklar orasidagi minimal masofalarni özida saqlaydi."
      ]
    },
    "pros": {
      "uz": [
        "Dasturiy kodi nihoyatda ixçam va sodda (atigi 4-5 qatorli içma-iç sikl)",
        "Manfiy vaznli qirralar mavjud bölganda ham töğri işlaydi",
        "Grafdagi barça juftliklar masofasini birdaniga hisoblab beradi"
      ]
    },
    "cons": {
      "uz": [
        "O(V^3) kubik vaqt murakkabligi sababli tugunlar soni köp (V > 500) bölgan graflarda sekin işlaydi",
        "Manfiy sikl (negative cycle) mavjud bölsa töğri işlamaydi"
      ]
    }
  }
};
