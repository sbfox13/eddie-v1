export interface Article {
  id: string
  category: string
  categorySlug: string
  title: string
  estimated_minutes: number
  short_description: string
  placeholder_body_sections: {
    heading?: string
    content: string
  }[]
}

export interface Category {
  id: string
  slug: string
  title: string
  description: string
  icon: string
}

export const categories: Category[] = [
  {
    id: "product-how-to",
    slug: "product-how-to",
    title: "Product How-To Guides",
    description: "Understand Eddie, modes, and alerts.",
    icon: "settings",
  },
  {
    id: "safety-education",
    slug: "safety-education",
    title: "Safety Education",
    description: "Water safety fundamentals and best practices.",
    icon: "shield",
  },
  {
    id: "cpr-first-aid",
    slug: "cpr-first-aid",
    title: "CPR and First Aid",
    description: "CPR, AED, and emergency basics.",
    icon: "heart-pulse",
  },
  {
    id: "video-tutorials",
    slug: "video-tutorials",
    title: "Video Tutorials",
    description: "Setup and configuration walkthroughs.",
    icon: "play-circle",
  },
]

export const articles: Article[] = [
  // Product How-To Guides
  {
    id: "how-eddie-works",
    category: "Product How-To Guides",
    categorySlug: "product-how-to",
    title: "How Eddie Works",
    estimated_minutes: 4,
    short_description: "Learn about Eddie's AI-powered drowning detection system.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Eddie uses advanced computer vision and artificial intelligence to monitor your pool area 24/7. The system analyzes video feeds in real-time to detect potential drowning situations and alert you immediately.",
      },
      {
        content:
          "The camera captures high-definition video and processes it locally using our proprietary AI model. This ensures fast response times and protects your privacy by keeping data on your property.",
      },
      {
        heading: "Detection Capabilities",
        content:
          "Eddie can distinguish between normal swimming activity and distress signals. The AI has been trained on thousands of scenarios to recognize the subtle signs of drowning that humans often miss.",
      },
      {
        content:
          "When Eddie detects a potential emergency, it immediately sends push notifications to all registered devices and can trigger audible alarms at your location.",
      },
      {
        heading: "False Alarm Prevention",
        content:
          "Our AI is designed to minimize false alarms while maintaining high sensitivity. Eddie learns your pool environment over time and adjusts its detection parameters accordingly.",
      },
      {
        heading: "Common Questions",
        content:
          "Does Eddie work at night? Yes, Eddie uses infrared capabilities for low-light monitoring. Does Eddie record video? Eddie only stores clips when alerts are triggered, respecting your privacy.",
      },
    ],
  },
  {
    id: "operating-modes-explained",
    category: "Product How-To Guides",
    categorySlug: "product-how-to",
    title: "Operating Modes Explained",
    estimated_minutes: 3,
    short_description: "Understand Supervision, After Hours, and Away modes.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Eddie offers three operating modes to match your pool usage patterns. Each mode adjusts sensitivity and alert behavior to provide appropriate protection without unnecessary interruptions.",
      },
      {
        heading: "Supervision Mode",
        content:
          "Use Supervision mode when people are actively using the pool with a designated supervisor present. Eddie monitors for distress but allows normal swimming activity without triggering alerts.",
      },
      {
        content:
          "In this mode, Eddie focuses on detecting genuine emergencies like prolonged submersion or lack of movement. Regular splashing and diving activities are recognized as normal behavior.",
      },
      {
        heading: "After Hours Mode",
        content:
          "After Hours mode is for times when the pool is closed but residents are home. Any unexpected pool entry will trigger an immediate alert to notify you of unauthorized access.",
      },
      {
        heading: "Away Mode",
        content:
          "Enable Away mode when no one is home. This provides maximum security with the highest sensitivity settings. Any motion in the pool area triggers alerts and optional professional monitoring notification.",
      },
      {
        heading: "Steps",
        content:
          "To change modes: 1) Open the Eddie app 2) Navigate to the Overview tab 3) Tap the desired mode button 4) Confirm the mode change. The new mode takes effect immediately.",
      },
    ],
  },
  {
    id: "alert-types-explained",
    category: "Product How-To Guides",
    categorySlug: "product-how-to",
    title: "What Does Each Alert Type Mean",
    estimated_minutes: 5,
    short_description: "Guide to AI alerts, mode changes, and system notifications.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Eddie sends different types of notifications to keep you informed about pool activity and system status. Understanding each alert type helps you respond appropriately.",
      },
      {
        heading: "AI Alerts",
        content:
          "AI Alerts are the most critical notifications. These indicate Eddie has detected a potential drowning or distress situation. AI Alerts require immediate attention and investigation.",
      },
      {
        content:
          "When you receive an AI Alert: 1) Check the pool immediately 2) View the alert video clip in the app 3) Call emergency services if needed 4) Mark the alert as resolved once the situation is addressed.",
      },
      {
        heading: "Mode Change Notifications",
        content:
          "These notifications confirm when operating modes change. You will receive a notification whenever someone switches between Supervision, After Hours, or Away modes.",
      },
      {
        heading: "System Notifications",
        content:
          "System notifications inform you about camera status, software updates, and maintenance needs. Examples include camera offline alerts, low storage warnings, and successful update confirmations.",
      },
      {
        heading: "Common Questions",
        content:
          "Can I customize notification sounds? Yes, in Settings > Notifications. Can I disable certain alerts? Mode change and system alerts can be customized, but AI Alerts cannot be disabled for safety reasons.",
      },
    ],
  },

  // Safety Education
  {
    id: "water-safety-fundamentals",
    category: "Safety Education",
    categorySlug: "safety-education",
    title: "Water Safety Fundamentals",
    estimated_minutes: 6,
    short_description: "Essential principles for pool and water safety.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Water safety is everyone's responsibility. Understanding the fundamentals can prevent accidents and save lives. This guide covers the essential principles every pool owner and user should know.",
      },
      {
        content:
          "Drowning is one of the leading causes of accidental death, particularly for children under 5. Most drowning incidents happen quickly and silently, often within arm's reach of safety.",
      },
      {
        heading: "The Layers of Protection",
        content:
          "Effective water safety uses multiple layers: barriers (fences, covers), alarms (pool alarms, Eddie), supervision, swimming ability, and emergency preparedness. No single layer is sufficient alone.",
      },
      {
        heading: "Supervision Guidelines",
        content:
          "Designate a Water Watcher who does nothing but watch the water. This person should not be on their phone, reading, or socializing. Rotate the Water Watcher role every 15-20 minutes to maintain alertness.",
      },
      {
        heading: "Swimming Ability",
        content:
          "Ensure all family members learn to swim from qualified instructors. However, remember that swimming ability does not make anyone drown-proof. Fatigue, medical emergencies, and accidents can affect even strong swimmers.",
      },
      {
        heading: "Common Questions",
        content:
          "At what age should children learn to swim? The AAP recommends swim lessons starting at age 1. Should I drain my pool when not in use? No, but ensure proper barriers and alarms are in place.",
      },
    ],
  },
  {
    id: "recognizing-drownings",
    category: "Safety Education",
    categorySlug: "safety-education",
    title: "Recognizing Drownings",
    estimated_minutes: 4,
    short_description: "Learn the signs of drowning that most people miss.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Drowning rarely looks like drowning in movies. Real drowning is often silent and can happen in seconds. Learning to recognize the actual signs of drowning can save a life.",
      },
      {
        heading: "The Instinctive Drowning Response",
        content:
          "When someone is drowning, their body enters an automatic survival response. They cannot call for help because breathing takes priority over speech. They cannot wave for help because their arms are pressing down on the water.",
      },
      {
        heading: "Signs to Watch For",
        content:
          "Look for: head low in water with mouth at water level, head tilted back with mouth open, glassy unfocused eyes, hyperventilating or gasping, attempting to swim but not making progress, trying to roll onto back, and vertical body position.",
      },
      {
        content:
          "Children playing in water make noise. When they go quiet, get to them immediately and find out why. Silence is often the first and only warning sign.",
      },
      {
        heading: "Steps",
        content:
          "If you suspect someone is drowning: 1) Call out to them - if they can respond verbally, they are not drowning 2) Reach or throw - extend a pole or throw a flotation device 3) Call for help immediately 4) Only enter the water as a last resort if trained.",
      },
    ],
  },
  {
    id: "water-rescue-basics",
    category: "Safety Education",
    categorySlug: "safety-education",
    title: "Water Rescue Basics",
    estimated_minutes: 5,
    short_description: "Safe techniques to help someone in water distress.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Knowing basic rescue techniques can help you assist someone in distress without putting yourself at risk. The key principle is: Reach, Throw, Row, Go - in that order of safety.",
      },
      {
        heading: "Reach",
        content:
          "From a secure position, extend something for the person to grab: a pole, branch, towel, or your arm while anchored to something solid. Lie flat to lower your center of gravity and prevent being pulled in.",
      },
      {
        heading: "Throw",
        content:
          "Throw a flotation device, rope, or anything that floats. Aim beyond the person so you can pull it back toward them. A plastic cooler, pool noodle, or empty water jug can all serve as emergency flotation.",
      },
      {
        heading: "Row",
        content:
          "If you have access to a boat, kayak, or paddleboard, approach the person from the side or stern. Let them grab the vessel rather than pulling them aboard immediately, which can capsize your craft.",
      },
      {
        heading: "Go (Last Resort)",
        content:
          "Only enter the water if you are a trained rescuer and all other options have failed. Drowning people can grab and submerge rescuers. Bring a flotation device and approach from behind if possible.",
      },
      {
        heading: "Common Questions",
        content:
          "Should I call 911 first or attempt rescue? Call 911 immediately - even a few minute delay can be critical. If others are present, have someone call while you begin rescue attempts.",
      },
    ],
  },
  {
    id: "safe-supervision-practices",
    category: "Safety Education",
    categorySlug: "safety-education",
    title: "Safe Supervision Practices",
    estimated_minutes: 4,
    short_description: "Best practices for effective pool supervision.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Active supervision is the most important layer of drowning prevention. Technology like Eddie supports supervision but never replaces the need for an attentive adult present during water activities.",
      },
      {
        heading: "The Water Watcher",
        content:
          "Designate a specific adult as Water Watcher. This person's only job is to watch the water continuously. They should not read, use their phone, socialize, or consume alcohol while on duty.",
      },
      {
        heading: "Steps",
        content:
          "Set a timer for 15-20 minute shifts. Pass a physical object (like a lanyard) when changing Water Watchers. This makes the handoff clear and ensures no gaps in supervision.",
      },
      {
        content:
          "Position yourself where you can see the entire pool and reach all areas quickly. Stand or sit facing the pool, not with your back to it.",
      },
      {
        heading: "Touch Supervision for Young Children",
        content:
          "Children under 5 or weak swimmers require touch supervision - stay within arm's reach at all times. This means being in the water with them, not watching from a chair.",
      },
      {
        heading: "Common Questions",
        content:
          "Can teenagers supervise younger children? Generally no - supervisors should be mature adults who can handle emergencies. Is supervision needed if kids know how to swim? Yes, always - accidents can happen to anyone.",
      },
    ],
  },
  {
    id: "pool-barrier-guidelines",
    category: "Safety Education",
    categorySlug: "safety-education",
    title: "Pool Barrier Guidelines",
    estimated_minutes: 5,
    short_description: "Physical barriers that prevent unsupervised access.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Pool barriers create a physical layer of protection that prevents unsupervised access, especially by young children. Most local codes require specific barrier standards for residential pools.",
      },
      {
        heading: "Fence Requirements",
        content:
          "Pool fences should be at least 4 feet high (5 feet recommended). Fence slats should be no more than 4 inches apart to prevent children from squeezing through. The fence should completely surround the pool with no gaps.",
      },
      {
        heading: "Gate Requirements",
        content:
          "Gates must be self-closing and self-latching. Latches should be on the pool side of the gate, at least 54 inches from the ground or protected by a shield. Never prop gates open.",
      },
      {
        heading: "Door Alarms",
        content:
          "If your home has direct access to the pool area, install alarms on all doors leading to the pool. These should sound an alert when the door is opened.",
      },
      {
        heading: "Pool Covers",
        content:
          "Safety covers should be ASTM certified and able to support an adult's weight. Mesh covers allow water to drain; solid covers require a pump. Never use solar covers as safety devices - they are not strong enough.",
      },
      {
        heading: "Common Questions",
        content:
          "Do barriers replace the need for supervision? No - barriers are one layer of protection but supervision remains essential. Can pool alarms replace barriers? No - alarms alert you after entry has occurred; barriers prevent entry.",
      },
    ],
  },
  {
    id: "pet-safety-around-water",
    category: "Safety Education",
    categorySlug: "safety-education",
    title: "Pet Safety Around Water",
    estimated_minutes: 3,
    short_description: "Keeping your pets safe around pools and water.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Not all dogs can swim, and even those that can may struggle to exit a pool. Pets can drown just like humans, and pool chemicals can be harmful if ingested in large amounts.",
      },
      {
        heading: "Teaching Pool Exit",
        content:
          "Show your pet where and how to exit the pool. Practice this repeatedly so they can find the steps or ramp if they fall in. Consider installing a pet ramp for easier exit.",
      },
      {
        content:
          "Never assume your dog is a natural swimmer. Breeds with short legs, flat faces, or heavy bodies (bulldogs, dachshunds) often cannot swim well. Use pet life jackets when appropriate.",
      },
      {
        heading: "Pool Covers and Pets",
        content:
          "Pool covers can trap pets who walk onto them expecting solid ground. Ensure pets cannot access the pool area when covers are in use, as they may not be strong enough to support animal weight.",
      },
      {
        heading: "Steps",
        content:
          "1) Teach pets where exits are located 2) Supervise pets near water like children 3) Provide fresh drinking water to discourage pool water consumption 4) Rinse chlorine from fur after swimming 5) Consider pet-safe barriers.",
      },
      {
        heading: "Common Questions",
        content:
          "Can Eddie detect pet emergencies? Eddie is optimized for human detection but may alert on unusual pet behavior. Is pool water safe for pets to drink? Small amounts are generally safe, but discourage regular drinking.",
      },
    ],
  },

  // CPR and First Aid
  {
    id: "cpr-basics",
    category: "CPR and First Aid",
    categorySlug: "cpr-first-aid",
    title: "CPR Basics",
    estimated_minutes: 6,
    short_description: "Hands-only CPR and rescue breathing fundamentals.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "CPR (Cardiopulmonary Resuscitation) can double or triple survival rates when performed immediately after cardiac arrest. Knowing the basics can save a life while waiting for emergency services.",
      },
      {
        heading: "Steps",
        content:
          "1) Check for responsiveness - tap and shout 'Are you okay?' 2) Call 911 immediately or have someone else call 3) Begin chest compressions if the person is not breathing normally.",
      },
      {
        heading: "Chest Compressions",
        content:
          "Place the heel of one hand on the center of the chest, between the nipples. Place your other hand on top, interlace fingers. Push hard and fast - at least 2 inches deep for adults, at a rate of 100-120 compressions per minute.",
      },
      {
        content:
          "Let the chest fully recoil between compressions. Minimize interruptions - keep going until help arrives or the person starts breathing. Switch with another rescuer every 2 minutes if possible to prevent fatigue.",
      },
      {
        heading: "For Drowning Victims",
        content:
          "Drowning is caused by lack of oxygen, so rescue breaths are particularly important. If trained: give 30 compressions, then 2 rescue breaths. If untrained: continuous chest compressions (hands-only CPR) is still effective.",
      },
      {
        heading: "Common Questions",
        content:
          "Can I hurt someone with CPR? Broken ribs can occur but survival is the priority. Can I be sued for helping? Good Samaritan laws protect rescuers in most jurisdictions. Should I stop if I'm tired? Switch with another person if possible.",
      },
    ],
  },
  {
    id: "rescue-breathing-basics",
    category: "CPR and First Aid",
    categorySlug: "cpr-first-aid",
    title: "Rescue Breathing Basics",
    estimated_minutes: 4,
    short_description: "Mouth-to-mouth resuscitation technique.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Rescue breathing provides oxygen to someone who has stopped breathing but may still have a heartbeat. This is particularly relevant for drowning victims where oxygen deprivation is the primary issue.",
      },
      {
        heading: "Steps",
        content:
          "1) Open the airway by tilting the head back and lifting the chin 2) Check for breathing - look, listen, and feel for no more than 10 seconds 3) If not breathing, pinch the nose closed 4) Create a seal over the mouth and give 2 breaths.",
      },
      {
        content:
          "Each breath should last about 1 second and make the chest visibly rise. If the chest doesn't rise, reposition the head and try again. Too much air too fast can cause stomach inflation.",
      },
      {
        heading: "Combined with CPR",
        content:
          "When giving CPR with rescue breaths: perform 30 chest compressions, then give 2 rescue breaths. This is one cycle. Continue until help arrives or the person starts breathing normally.",
      },
      {
        heading: "Barrier Devices",
        content:
          "Pocket masks and face shields provide a barrier between you and the victim. Keep one near your pool if possible. However, don't delay rescue breathing while searching for a device.",
      },
      {
        heading: "Common Questions",
        content:
          "Is rescue breathing safe? Risk of disease transmission is very low. Is hands-only CPR acceptable? Yes, especially if untrained - chest compressions alone can be lifesaving.",
      },
    ],
  },
  {
    id: "aed-basics",
    category: "CPR and First Aid",
    categorySlug: "cpr-first-aid",
    title: "AED Basics",
    estimated_minutes: 4,
    short_description: "Using an Automated External Defibrillator.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "An AED (Automated External Defibrillator) can analyze heart rhythm and deliver an electric shock to restore normal rhythm during cardiac arrest. AEDs are designed for use by anyone, even without training.",
      },
      {
        heading: "Steps",
        content:
          "1) Turn on the AED and follow voice prompts 2) Expose the chest and dry it if wet (important for drowning) 3) Apply pads as shown in diagrams - one on upper right chest, one on lower left side 4) Ensure no one is touching the victim 5) Press shock button if advised.",
      },
      {
        content:
          "The AED will analyze the rhythm and tell you if a shock is needed. If it says 'no shock advised,' continue CPR immediately. AEDs will not shock a normal rhythm - you cannot harm someone by using one.",
      },
      {
        heading: "AED and Water",
        content:
          "Move the victim away from standing water before using an AED. Dry the chest before applying pads. Water between pads can cause the shock to arc across the skin instead of through the heart.",
      },
      {
        heading: "Where to Find AEDs",
        content:
          "AEDs are commonly located in gyms, schools, airports, shopping centers, and office buildings. Look for the distinctive red or green cabinet with a heart symbol. Consider having one at home if you have a pool.",
      },
      {
        heading: "Common Questions",
        content:
          "Can I hurt someone with an AED? No - AEDs only shock abnormal rhythms. Do I need training? No - AEDs provide voice instructions. How much do home AEDs cost? Typically $1,200-$2,000.",
      },
    ],
  },
  {
    id: "choking-basics",
    category: "CPR and First Aid",
    categorySlug: "cpr-first-aid",
    title: "Choking Basics",
    estimated_minutes: 4,
    short_description: "How to help someone who is choking.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Choking occurs when an object blocks the airway, preventing breathing. While less common in pool settings, choking can occur when eating near the pool or when children put objects in their mouths.",
      },
      {
        heading: "Signs of Choking",
        content:
          "Universal choking sign: hands clutched to throat. Other signs include inability to speak, cough, or breathe; weak cough; high-pitched sounds when breathing; skin turning blue; and loss of consciousness.",
      },
      {
        heading: "Steps",
        content:
          "For conscious adults: 1) Ask 'Are you choking?' 2) Stand behind them, wrap arms around waist 3) Make a fist with one hand, place it above the navel 4) Grasp fist with other hand 5) Give quick upward thrusts until object is expelled.",
      },
      {
        heading: "For Infants",
        content:
          "Hold infant face-down on your forearm, head lower than chest. Give 5 back blows between shoulder blades. Turn infant face-up and give 5 chest thrusts. Repeat until object is expelled or infant becomes unconscious.",
      },
      {
        heading: "If Person Becomes Unconscious",
        content:
          "Lower them to the ground. Call 911. Begin CPR, but before each breath, look in the mouth for the object. If you see it, sweep it out with your finger. Do not do blind finger sweeps.",
      },
      {
        heading: "Common Questions",
        content:
          "Can I perform abdominal thrusts on pregnant women? Use chest thrusts instead. Should I try to remove a visible object? Only if clearly visible and easily removed. What if I'm alone and choking? Perform self-administered thrusts against a chair.",
      },
    ],
  },
  {
    id: "heat-cold-weather-issues",
    category: "CPR and First Aid",
    categorySlug: "cpr-first-aid",
    title: "Heat and Cold Weather Issues",
    estimated_minutes: 5,
    short_description: "Recognizing and treating temperature-related emergencies.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Pool environments can expose people to temperature extremes. Heat exhaustion and heat stroke are risks during hot weather, while hypothermia can occur in cool water or prolonged swimming.",
      },
      {
        heading: "Heat Exhaustion",
        content:
          "Signs: heavy sweating, weakness, cold/clammy skin, nausea, headache. Treatment: move to cool area, loosen clothing, apply cool wet cloths, sip water. If vomiting occurs or symptoms worsen, call 911.",
      },
      {
        heading: "Heat Stroke",
        content:
          "Signs: high body temperature (103°F+), hot/red/dry skin, rapid pulse, confusion, loss of consciousness. This is a medical emergency - call 911 immediately. Cool the person rapidly while waiting for help.",
      },
      {
        heading: "Hypothermia",
        content:
          "Signs: shivering, slurred speech, slow breathing, confusion, drowsiness. Treatment: move to warm area, remove wet clothing, warm the body core first (chest, neck, head). Do not rub limbs or give alcohol.",
      },
      {
        heading: "Prevention",
        content:
          "Stay hydrated, take breaks from the water, use sunscreen. Monitor pool water temperature - water below 70°F can lead to hypothermia with extended exposure. Watch children for signs of chilling.",
      },
      {
        heading: "Common Questions",
        content:
          "Can you get hypothermia in a heated pool? Rarely, but exhaustion in warm water can impair thermoregulation. How long until hypothermia sets in? In 60°F water, potentially within 30-40 minutes.",
      },
    ],
  },
  {
    id: "head-neck-issues",
    category: "CPR and First Aid",
    categorySlug: "cpr-first-aid",
    title: "Head and Neck Issues",
    estimated_minutes: 4,
    short_description: "Managing potential spinal injuries in water.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Diving accidents are a leading cause of spinal cord injuries. Knowing how to support someone with a potential spinal injury in water can prevent permanent paralysis.",
      },
      {
        heading: "When to Suspect Spinal Injury",
        content:
          "Suspect a spinal injury if the person dove into shallow water, fell from height into the water, was in a collision, complains of neck or back pain, has tingling or numbness, or cannot move limbs.",
      },
      {
        heading: "Steps",
        content:
          "1) Call 911 immediately 2) Do not move the person unless in immediate danger 3) Keep the head, neck, and spine aligned 4) If in water, support the person in a horizontal position 5) Wait for trained rescuers.",
      },
      {
        heading: "In-Water Stabilization",
        content:
          "Support the head and neck in neutral position. Float the person on their back while keeping the spine straight. Use your forearms to splint the head and neck. Do not remove them from the water unless trained.",
      },
      {
        heading: "If CPR Is Needed",
        content:
          "If the person is not breathing, CPR is still necessary. Use the jaw thrust instead of head tilt to open the airway - push the jaw forward without moving the neck. This is challenging; do your best.",
      },
      {
        heading: "Common Questions",
        content:
          "Should I remove their helmet if they're wearing one? No - leave helmets in place unless blocking airway. What if I made the injury worse? Not giving CPR to someone who needs it is worse than potential spinal movement.",
      },
    ],
  },

  // Video Tutorials
  {
    id: "setup-walkthrough",
    category: "Video Tutorials",
    categorySlug: "video-tutorials",
    title: "Setup Walkthrough",
    estimated_minutes: 8,
    short_description: "Complete guide to setting up your Eddie system.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "This video tutorial walks you through the complete Eddie setup process, from unboxing to your first successful alert test. Follow along step by step for the smoothest installation experience.",
      },
      {
        content:
          "VIDEO PLACEHOLDER: Setup walkthrough video covering unboxing, physical installation, WiFi connection, app pairing, and initial configuration.",
      },
      {
        heading: "What You'll Need",
        content:
          "Eddie camera unit, mounting hardware (included), power adapter, smartphone with Eddie app installed, WiFi network name and password, ladder or step stool for mounting.",
      },
      {
        heading: "Steps",
        content:
          "1) Download the Eddie app and create an account 2) Unbox and inspect your Eddie camera 3) Choose your mounting location 4) Connect power and follow app prompts for WiFi setup 5) Position and secure the camera 6) Run the initial calibration.",
      },
      {
        content:
          "The video shows optimal camera angles and heights for different pool shapes. It also demonstrates common setup mistakes and how to avoid them.",
      },
      {
        heading: "Common Questions",
        content:
          "How long does setup take? Approximately 30-45 minutes. What if my WiFi doesn't reach the pool? Consider a WiFi extender or mesh network. Can I set up multiple cameras? Yes, add each camera through the app.",
      },
    ],
  },
  {
    id: "mounting-the-camera",
    category: "Video Tutorials",
    categorySlug: "video-tutorials",
    title: "Mounting the Camera",
    estimated_minutes: 6,
    short_description: "Best practices for camera placement and mounting.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Proper camera mounting is essential for optimal detection coverage. This video demonstrates various mounting options and shows how to achieve the best viewing angle for your specific pool layout.",
      },
      {
        content:
          "VIDEO PLACEHOLDER: Camera mounting demonstration showing wall mount, eave mount, and post mount options with proper angles and coverage zones.",
      },
      {
        heading: "Mounting Height",
        content:
          "Install Eddie 8-12 feet above the pool surface for optimal coverage. Higher mounting provides better coverage of larger pools. Ensure the camera can see the entire water surface without obstructions.",
      },
      {
        heading: "Viewing Angle",
        content:
          "Angle the camera to capture the full pool surface with minimal glare. Avoid pointing directly at the sun's path. The app shows a live preview during setup to help you adjust the angle.",
      },
      {
        heading: "Steps",
        content:
          "1) Mark mounting hole locations using the template 2) Drill pilot holes 3) Insert wall anchors if mounting on masonry 4) Attach mounting bracket 5) Connect power cable 6) Attach camera to bracket 7) Adjust angle using live preview.",
      },
      {
        heading: "Common Questions",
        content:
          "Can Eddie handle weather? Yes, it's rated IP66 for outdoor use. What about night visibility? Eddie has infrared for low-light monitoring. Can I move the camera after mounting? Yes, but recalibration may be needed.",
      },
    ],
  },
  {
    id: "configuring-users",
    category: "Video Tutorials",
    categorySlug: "video-tutorials",
    title: "Configuring Users",
    estimated_minutes: 5,
    short_description: "Adding family members and setting permissions.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Eddie supports multiple users with different permission levels. This tutorial shows how to invite family members, set up user roles, and manage temporary access for guests or service providers.",
      },
      {
        content:
          "VIDEO PLACEHOLDER: User configuration walkthrough showing invitation process, role assignment, and permission management.",
      },
      {
        heading: "User Roles",
        content:
          "Admin: Full access to all settings and cameras. User: Can view cameras and receive alerts. Guest: Temporary access that expires after a set period. Each role can be customized for your needs.",
      },
      {
        heading: "Steps",
        content:
          "1) Go to Settings > Users 2) Tap 'Invite User' 3) Enter email address 4) Select user role 5) Choose which sites they can access 6) Send invitation. The new user will receive an email to create their account.",
      },
      {
        content:
          "For temporary access like pool maintenance workers, set an expiration date when creating the user. Access automatically revokes after the specified time.",
      },
      {
        heading: "Common Questions",
        content:
          "How many users can I add? Depends on your subscription plan. Can users have different site access? Yes, assign specific sites to each user. What if someone loses their phone? Remove their device from account settings.",
      },
    ],
  },
  {
    id: "configuring-alerts",
    category: "Video Tutorials",
    categorySlug: "video-tutorials",
    title: "Configuring Alerts",
    estimated_minutes: 5,
    short_description: "Customizing notification settings and alert preferences.",
    placeholder_body_sections: [
      {
        heading: "Overview",
        content:
          "Proper alert configuration ensures you receive notifications when it matters without being overwhelmed. This video covers notification types, delivery methods, and sensitivity adjustments.",
      },
      {
        content:
          "VIDEO PLACEHOLDER: Alert configuration tutorial showing notification settings, sound customization, and sensitivity adjustments.",
      },
      {
        heading: "Notification Types",
        content:
          "AI Alerts: Critical drowning detection alerts - always enabled. Mode Changes: Notifications when operating mode changes. System Updates: Camera status and maintenance notifications. Each can be customized separately.",
      },
      {
        heading: "Delivery Methods",
        content:
          "Push notifications to mobile app (primary method). Email notifications for account-related updates. SMS alerts available on premium plans. Customize which alerts use which delivery methods.",
      },
      {
        heading: "Steps",
        content:
          "1) Go to Settings > Notifications 2) Enable/disable notification categories 3) Customize alert sounds 4) Set quiet hours for non-critical alerts 5) Configure delivery methods for each alert type 6) Test your configuration.",
      },
      {
        heading: "Common Questions",
        content:
          "Can I disable AI alerts? No - these are critical safety alerts. Why am I not receiving alerts? Check app permissions and Do Not Disturb settings. Can different users have different alert settings? Yes, each user manages their own notification preferences.",
      },
    ],
  },
]

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((article) => article.categorySlug === categorySlug)
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id)
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug)
}
