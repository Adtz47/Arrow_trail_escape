#!/usr/bin/env python3
"""Quick MongoDB Atlas connection tester.

Prompts for your password securely (it is NOT shown on screen and NOT saved),
URL-encodes it for you, connects, and reports success/failure. It never prints
the password back.

Usage:
    python3 backend/scripts/test_mongo.py

Requires pymongo with SRV support:
    python3 -m pip install "pymongo[srv]"
"""
import sys
from getpass import getpass
from urllib.parse import quote_plus

USER = "ixadigitalcom_db_user"
HOST = "cluster0.mhu072n.mongodb.net"
DB_NAME = "arrowgama"

try:
    from pymongo import MongoClient
    from pymongo.errors import OperationFailure, ServerSelectionTimeoutError
except ImportError:
    sys.exit('pymongo not installed. Run:  python3 -m pip install "pymongo[srv]"')

password = getpass(f"Password for {USER}: ")
uri = f"mongodb+srv://{USER}:{quote_plus(password)}@{HOST}/?appName=Cluster0"

print("Connecting...")
client = MongoClient(uri, serverSelectionTimeoutMS=8000)
try:
    client.admin.command("ping")
    dbs = client.list_database_names()
    print("\n✅ SUCCESS — password is correct and connection works.")
    print(f"   Existing databases on the cluster: {dbs}")
    print(f"   '{DB_NAME}' will be created automatically on first write.")
except OperationFailure:
    print("\n❌ AUTH FAILED — the password (or username) is wrong.")
    sys.exit(1)
except ServerSelectionTimeoutError:
    print("\n❌ COULD NOT REACH CLUSTER — likely your current IP isn't in the")
    print("   Atlas Network Access list. Add it, then retry.")
    sys.exit(1)
finally:
    client.close()
