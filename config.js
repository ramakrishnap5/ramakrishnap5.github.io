window.PorfolioConfig = {
  name: "Ramakrishna P",
  jobTitle: "Embedded Systems Engineer → Robotics & Autonomous Systems",
  jobDescription:
    "I test and debug how software talks to hardware: SPI, I2C, UART, BLE and embedded Linux. " +
    "I'm now building toward autonomous robots, with ROS 2, control, and computer vision. " +
    "This site documents what I build, including the failures.",

  skills: [
    {
      name: "Embedded & Firmware",
      description:
        "C, nRF52 (Nordic SDK), BLE, OTA/DFU, sensor and peripheral integration over SPI, I2C and UART."
    },
    {
      name: "Embedded Linux & Validation",
      description:
        "Device Tree, sysfs, ioctl interfaces, bus and platform validation, regression testing, Gerrit workflows."
    },
    {
      name: "Hardware Debugging",
      description:
        "Logic analyzers (Saleae), J-Link, protocol analyzers, nRF Sniffer, Wireshark, power profiling."
    },
    {
      name: "Python & Automation",
      description:
        "Log parsing, test automation and protocol-test scripting. Using NumPy and OpenCV as I move into robotics."
    },
    {
      name: "Currently learning",
      description:
        "C++, control systems (PID), ROS 2, Gazebo simulation, SLAM and navigation, computer vision."
    }
  ],

  works: [
    {
      name: "Autonomous Mobile Robot (in progress)",
      description:
        "Two-wheel differential-drive robot: ESP32-S3 for motor control and encoders, Linux computer running ROS 2 for SLAM and navigation.",
      link: "https://github.com/YOUR_GITHUB_USERNAME"
    },
    {
      name: "AI Robotic Vision (planned)",
      description:
        "Camera-based object detection (OpenCV, YOLO) feeding positions to a robotic arm, starting in simulation.",
      link: "https://github.com/YOUR_GITHUB_USERNAME"
    },
    {
      name: "Railway Safety Inspection Robot (concept)",
      description:
        "An experimental inspection robot that monitors a route with cameras and sensors and reports anomalies to a dashboard over MQTT. Monitoring only, never safety-critical control.",
      link: "https://github.com/YOUR_GITHUB_USERNAME"
    }
  ],

  buildLog: [
    {
      name: "Dec 2026: Starting the build",
      description:
        "Put this site online and started a 9-month robotics plan: C++, math, motor control and PID, then ROS 2. I'll post what works and what breaks."
    }
  ],

  contacts: {
    email: "paritala200221@gmail.com",
    links: [
      { name: "GitHub", link: "https://github.com/YOUR_GITHUB_USERNAME" },
      { name: "LinkedIn", link: "https://www.linkedin.com/in/ramakrishna-p-a1449b237/" }
    ]
  }
};