from agents.email_parser import parse_email


email = """
Hi, I'm John Smith, Operations Manager at ABC Robotics.
We are looking for autonomous drone solutions for warehouse
inventory inspections across our facilities and would like
to schedule a demo next week.
"""


result = parse_email(email)

print(result)