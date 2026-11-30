5. Step 3 – Learn networking for IP CCTV


Understand this connection:
IP Camera 1 ──┐
IP Camera 2 ──┼── PoE Switch ─── NVR
IP Camera 3 ──┘        │           │
                       │         Monitor
                    Router


Networking topics to learn
Topic	Example
IP address	192.168.1.100
Subnet mask	255.255.255.0
Gateway	192.168.1.1
DNS	Domain name resolution
DHCP	Automatic IP assignment
Static IP	Fixed camera IP
PoE	Power over Ethernet
VLAN	Separate camera network
TCP/IP	Network communication
Bandwidth	Data transmitted per second

Example practical project
You have 16 IP cameras.

Your job is to:
1. Connect the cameras to a PoE switch.
2. Give each camera an IP address.
3. Configure the NVR.
4. Add the 16 cameras to the NVR.
5. Configure recording.
6. Configure playback.
7. Test remote monitoring with proper authorisation.
8. Check whether all cameras are recording correctly.
You should also learn how to calculate bandwidth and storage capacity.
Example storage calculation
Suppose:
- 16 cameras.
- Each camera uses 4 Mbps.
- Recording is continuous.
- Recording duration is 30 days.
Total bandwidth:
\[
16 \times 4 = 64\text{ Mbps}
\]

Approximate storage:
\[
\frac{64 \times 30 \times 86400}{8}
=20,736,000\text{ MB}
\]

That is approximately 20.7 TB in decimal units, before additional allowances for system overhead and storage configuration.

This is the type of calculation an engineer should understand.