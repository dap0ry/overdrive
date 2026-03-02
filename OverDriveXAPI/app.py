from flask import Flask, request, jsonify
from flask_pymongo import PyMongo
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv
from datetime import datetime, timedelta
from bson import ObjectId
from flask_cors import CORS
import os
import random
<<<<<<< HEAD
import requests
=======
import smtplib
import ssl
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime, timedelta
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f

import math

K_FACTOR = 32

def calculate_elo(player_elo, opponent_elo, score):
    expected = 1 / (1 + 10 ** ((opponent_elo - player_elo) / 400))
    new_elo = player_elo + K_FACTOR * (score - expected)
    return round(new_elo)

def get_rank_from_elo(elo):
    if elo < 900:
        return "Bronze"
    elif elo < 1100:
        return "Silver"
    elif elo < 1300:
        return "Gold"
    elif elo < 1500:
        return "Platinum"
    elif elo < 1700:
        return "Diamond"
    else:
        return "Master"

def recalculate_global_stats(user_id):
    from bson import ObjectId

    stats = list(mongo.db.user_game_stats.find({"user_id": ObjectId(user_id)}))

    total_wins = sum(s["wins"] for s in stats)
    total_losses = sum(s["losses"] for s in stats)
    total_matches = total_wins + total_losses

    if total_matches > 0:
        avg_elo = sum(s["elo"] for s in stats) / len(stats)
    else:
        avg_elo = 1000

    global_rank = get_rank_from_elo(avg_elo)

    mongo.db.user_global_stats.update_one(
        {"user_id": ObjectId(user_id)},
        {
            "$set": {
                "total_wins": total_wins,
                "total_losses": total_losses,
                "total_matches": total_matches,
                "global_elo": round(avg_elo),
                "global_rank": global_rank
            }
        }
    )

    # Sync custom 'clasificacion' collection
    user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
    if user:
        mongo.db.clasificacion.update_one(
            {"user_id": ObjectId(user_id)},
            {
                "$set": {
                    "username": user["username"],
                    "elo": round(avg_elo)
                }
            },
            upsert=True
        )

def calculate_level(xp):
    return (xp // 100) + 1

def send_verification_email(dest_email, code):
<<<<<<< HEAD
    # Cogemos la API Key que configuraste en Render
    api_key = os.getenv("BREVO_API_KEY")
    sender_email = "onedrivexservice@gmail.com" 
    
    if not api_key:
        print("CRITICAL: BREVO_API_KEY no está configurada en las variables de entorno.")
        return False

    url = "https://api.brevo.com/v3/smtp/email"
    
    headers = {
        "accept": "application/json",
        "api-key": api_key,
        "content-type": "application/json"
    }
    
    # Tu diseño HTML original
    html_content = f"""
    <html>
    <body style="background-color: #050505; color: #ffffff; font-family: sans-serif; padding: 40px; text-align: center;">
        <div style="max-width: 500px; margin: 0 auto; background-color: #111; border: 1px solid #333; padding: 30px; border-radius: 12px;">
            <h1 style="color: #ff0000; margin-bottom: 30px;">OverDrive<span style="color: #ffffff;">X</span></h1>
            <p style="font-size: 1.1rem; color: #ccc;">Introduce este código para verificar tu cuenta:</p>
            <div style="background: #000; border: 2px solid #ff5500; font-size: 3.5rem; color: #ff5500; font-weight: bold; letter-spacing: 10px; padding: 20px; margin: 30px 0; border-radius: 8px;">
                {code}
            </div>
            <p style="color: #888; font-size: 0.9rem;">Este código caducará en 2 minutos por seguridad.</p>
=======
    sender_email = "onedrivexservice@gmail.com"
    password = os.getenv("SMTP_PASSWORD")
    
    if not password:
        print("Error: SMTP_PASSWORD not set in environment variables")
        return False

    message = MIMEMultipart("alternative")
    message["Subject"] = "Código de Verificación - OverDriveX"
    message["From"] = f"OverDriveX <{sender_email}>"
    message["To"] = dest_email

    text = f"Tu código de verificación para OverDriveX es: {code}. Tienes 2 minutos para usarlo."
    html = f"""
    <html>
    <body style="background-color: #050505; color: #ffffff; font-family: sans-serif; padding: 20px;">
        <h1 style="color: #ff0000; text-align: center;">OverDrive<span style="color: #ffffff;">X</span></h1>
        <div style="background-color: #111; border: 1px solid #333; padding: 20px; border-radius: 8px; text-align: center;">
            <p style="font-size: 1.1rem;">Tu código de verificación para registrarte es:</p>
            <h2 style="font-size: 3rem; color: #ff5500; letter-spacing: 5px; margin: 20px 0;">{code}</h2>
            <p style="color: #888; font-size: 0.9rem;">Este código caducará en 2 minutos.</p>
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
        </div>
    </body>
    </html>
    """
<<<<<<< HEAD

    # Datos que le enviamos a la API de Brevo
    payload = {
        "sender": {"name": "OverDriveX", "email": sender_email},
        "to": [{"email": dest_email}],
        "subject": f"{code} es tu código para OverDriveX",
        "htmlContent": html_content
    }

    try:
        print(f"DEBUG: Enviando email a {dest_email} via API de Brevo...")
        # Petición HTTP al puerto 443 (este NUNCA lo bloquea Render)
        response = requests.post(url, json=payload, headers=headers, timeout=10)
        
        if response.status_code in [200, 201]:
            print("DEBUG: ¡Email enviado exitosamente!")
            return True
        else:
            print(f"ERROR de Brevo. Código: {response.status_code}, Detalle: {response.text}")
            return False
            
    except Exception as e:
        print(f"CRITICAL ERROR al conectar con Brevo: {e}")
=======
    
    message.attach(MIMEText(text, "plain"))
    message.attach(MIMEText(html, "html"))

    context = ssl.create_default_context()
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=context) as server:
            server.login(sender_email, password)
            server.sendmail(sender_email, dest_email, message.as_string())
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
        return False

# =========================
# Cargar variables entorno
# =========================
load_dotenv()

app = Flask(__name__)
CORS(app)

app.config["MONGO_URI"] = os.getenv("MONGO_URI")
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")

mongo = PyMongo(app)
jwt = JWTManager(app)

# =========================
# CREATE MATCH
# =========================
@app.route("/match", methods=["POST"])
@jwt_required()
def create_match():
    from flask_jwt_extended import get_jwt_identity
    from bson import ObjectId
    from datetime import datetime

    data = request.json

    game_slug = data.get("game_slug")
    opponent_id = data.get("opponent_id")
    result = data.get("result")  # "win" o "loss"

    if not game_slug or not opponent_id or result not in ["win", "loss"]:
        return jsonify({"msg": "Invalid data"}), 400

    current_user_id = get_jwt_identity()

    if current_user_id == opponent_id:
        return jsonify({"msg": "You cannot play against yourself"}), 400

    # Buscar juego
    game = mongo.db.games.find_one({"slug": game_slug})
    if not game:
        return jsonify({"msg": "Game not found"}), 404

    # Verificar oponente
    opponent = mongo.db.users.find_one({"_id": ObjectId(opponent_id)})
    if not opponent:
        return jsonify({"msg": "Opponent not found"}), 404

    # Buscar stats
    player_stats = mongo.db.user_game_stats.find_one({
        "user_id": ObjectId(current_user_id),
        "game_id": game["_id"]
    })

    opponent_stats = mongo.db.user_game_stats.find_one({
        "user_id": ObjectId(opponent_id),
        "game_id": game["_id"]
    })

    if not player_stats or not opponent_stats:
        return jsonify({"msg": "Stats not found"}), 404

    player_elo = player_stats["elo"]
    opponent_elo = opponent_stats["elo"]

    # Score
    player_score = 1 if result == "win" else 0
    opponent_score = 0 if result == "win" else 1

    # Calcular ELO
    new_player_elo = calculate_elo(player_elo, opponent_elo, player_score)
    new_opponent_elo = calculate_elo(opponent_elo, player_elo, opponent_score)

    # ================= XP =================
    player_xp_gain = 25 if result == "win" else 10
    opponent_xp_gain = 10 if result == "win" else 25

    player_user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
    opponent_user = mongo.db.users.find_one({"_id": ObjectId(opponent_id)})

    new_player_xp = player_user.get("xp", 0) + player_xp_gain
    new_opponent_xp = opponent_user.get("xp", 0) + opponent_xp_gain

    new_player_level = calculate_level(new_player_xp)
    new_opponent_level = calculate_level(new_opponent_xp)

    mongo.db.users.update_one(
        {"_id": ObjectId(current_user_id)},
        {"$set": {"xp": new_player_xp, "level": new_player_level}}
    )

    mongo.db.users.update_one(
        {"_id": ObjectId(opponent_id)},
        {"$set": {"xp": new_opponent_xp, "level": new_opponent_level}}
    )

    # ============== UPDATE GAME STATS ==============
    mongo.db.user_game_stats.update_one(
        {"_id": player_stats["_id"]},
        {
            "$set": {
                "elo": new_player_elo,
                "rank": get_rank_from_elo(new_player_elo)
            },
            "$inc": {
                "wins": 1 if result == "win" else 0,
                "losses": 1 if result == "loss" else 0
            }
        }
    )

    mongo.db.user_game_stats.update_one(
        {"_id": opponent_stats["_id"]},
        {
            "$set": {
                "elo": new_opponent_elo,
                "rank": get_rank_from_elo(new_opponent_elo)
            },
            "$inc": {
                "wins": 1 if result == "loss" else 0,
                "losses": 1 if result == "win" else 0
            }
        }
    )

    # ============== SAVE MATCH HISTORY (2 DOCS) ==============
    now = datetime.utcnow()

    mongo.db.matches.insert_one({
        "player_id": ObjectId(current_user_id),
        "opponent_id": ObjectId(opponent_id),
        "game_id": game["_id"],
        "result": "WIN" if result == "win" else "LOSS",
        "elo_before": player_elo,
        "elo_after": new_player_elo,
        "created_at": now
    })

    mongo.db.matches.insert_one({
        "player_id": ObjectId(opponent_id),
        "opponent_id": ObjectId(current_user_id),
        "game_id": game["_id"],
        "result": "LOSS" if result == "win" else "WIN",
        "elo_before": opponent_elo,
        "elo_after": new_opponent_elo,
        "created_at": now
    })

    return jsonify({"msg": "Match recorded successfully"}), 200

    # =========================
    # GUARDAR HISTORIAL (2 DOCUMENTOS)
    # =========================

    now = datetime.utcnow()

    # Documento para el jugador actual
    mongo.db.matches.insert_one({
        "player_id": ObjectId(current_user_id),
        "opponent_id": ObjectId(opponent_id),
        "game_id": game["_id"],
        "result": "WIN" if result == "win" else "LOSS",
        "elo_before": player_elo,
        "elo_after": new_player_elo,
        "created_at": now
    })

    # Documento para el oponente
    mongo.db.matches.insert_one({
        "player_id": ObjectId(opponent_id),
        "opponent_id": ObjectId(current_user_id),
        "game_id": game["_id"],
        "result": "LOSS" if result == "win" else "WIN",
        "elo_before": opponent_elo,
        "elo_after": new_opponent_elo,
        "created_at": now
    })

    # Recalcular estadísticas globales
    recalculate_global_stats(current_user_id)
    recalculate_global_stats(opponent_id)

    return jsonify({"msg": "Match recorded successfully"}), 200



@app.route("/dashboard/<user_id>", methods=["GET"])
@jwt_required()
def dashboard(user_id):
    from bson import ObjectId

    user = mongo.db.users.find_one({"_id": ObjectId(user_id)})

    if not user:
        return jsonify({"msg": "User not found"}), 404

    global_stats = mongo.db.user_global_stats.find_one({
        "user_id": ObjectId(user_id)
    })

    last_matches_cursor = (
        mongo.db.matches.find({"player_id": ObjectId(user_id)})
        .sort("created_at", -1)
        .limit(5)
    )

    last_matches = []

    for match in last_matches_cursor:
        game = mongo.db.games.find_one({"_id": match["game_id"]})
        last_matches.append({
            "id": str(match["_id"]),
            "game_name": game["name"] if game else "Juego Desconocido",
            "result": match["result"],
            "elo_before": match["elo_before"],
            "elo_after": match["elo_after"],
            "created_at": match["created_at"].isoformat()
        })

    clean_global_stats = {
        "total_wins": global_stats.get("total_wins", 0),
        "total_losses": global_stats.get("total_losses", 0),
        "total_matches": global_stats.get("total_matches", 0),
        "global_elo": global_stats.get("global_elo", 1000),
        "global_rank": global_stats.get("global_rank", "Unranked")
    }

    # Actualizar last_active
    now = datetime.utcnow()
    mongo.db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {"last_active": now}}
    )

    # Estadísticas de Amigos
    total_friends = mongo.db.friends.count_documents({
        "$or": [
            {"requester": ObjectId(user_id), "status": "accepted"},
            {"recipient": ObjectId(user_id), "status": "accepted"}
        ]
    })

    pending_requests = mongo.db.friends.count_documents({
        "recipient": ObjectId(user_id),
        "status": "pending"
    })

    # Obtener IDs de amigos para ver quién está online
    friendships = list(mongo.db.friends.find({
        "$or": [
            {"requester": ObjectId(user_id), "status": "accepted"},
            {"recipient": ObjectId(user_id), "status": "accepted"}
        ]
    }))

    friend_ids = []
    for f in friendships:
        friend_id = f["recipient"] if str(f["requester"]) == user_id else f["requester"]
        friend_ids.append(friend_id)

    # Online = activo en los últimos 5 minutos
    from datetime import timedelta
    five_min_ago = now - timedelta(minutes=5)
    
    online_friends = mongo.db.users.count_documents({
        "_id": {"$in": friend_ids},
        "last_active": {"$gte": five_min_ago}
    })

    # Estadísticas de Torneos
    total_tournaments = mongo.db.tournaments.count_documents({
        "participants": ObjectId(user_id)
    })

    return jsonify({
        "username": user["username"],
        "xp": user.get("xp", 0),
        "level": user.get("level", 1),
        "avatar_url": user.get("avatar_url", ""), 
        "stats": clean_global_stats,
        "total_tournaments": total_tournaments,
        "last_matches": last_matches,
        "friends": {
            "total": total_friends,
            "online": online_friends,
            "pending": pending_requests
        }
    }), 200

@app.route("/stats/<user_id>", methods=["GET"])
@jwt_required()
def get_user_stats(user_id):
    from bson import ObjectId

    user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        return jsonify({"msg": "User not found"}), 404

    global_stats = mongo.db.user_global_stats.find_one({"user_id": ObjectId(user_id)})

    clean_global = {
        "total_wins": global_stats.get("total_wins", 0) if global_stats else 0,
        "total_losses": global_stats.get("total_losses", 0) if global_stats else 0,
        "total_matches": global_stats.get("total_matches", 0) if global_stats else 0,
        "global_elo": global_stats.get("global_elo", 1000) if global_stats else 1000,
        "global_rank": global_stats.get("global_rank", "Unranked") if global_stats else "Unranked"
    }

    game_stats_cursor = list(mongo.db.user_game_stats.find({"user_id": ObjectId(user_id)}))
    game_stats_list = []
    for gs in game_stats_cursor:
        game = mongo.db.games.find_one({"_id": gs["game_id"]})
        game_stats_list.append({
            "game_name": game["name"] if game else "Desconocido",
            "game_slug": game["slug"] if game else "",
            "elo": gs.get("elo", 1000),
            "rank": gs.get("rank", "Unranked"),
            "wins": gs.get("wins", 0),
            "losses": gs.get("losses", 0)
        })

    return jsonify({
        "global": clean_global,
        "game_stats": game_stats_list
    }), 200



@app.route("/user/avatar", methods=["POST"])
@jwt_required()
def update_avatar():
    current_user_id = get_jwt_identity()
    data = request.json
    avatar_url = data.get("avatar_url")
    full_char_url = data.get("full_char_url", "") # Nuevo campo opcional

    if not avatar_url:
        return jsonify({"msg": "Avatar URL is required"}), 400

    mongo.db.users.update_one(
        {"_id": ObjectId(current_user_id)},
        {"$set": {
            "avatar_url": avatar_url,
            "full_char_url": full_char_url
        }}
    )

    return jsonify({"msg": "Profile images updated successfully"}), 200

@app.route("/leaderboard", methods=["GET"])
@jwt_required()
def get_leaderboard():
    # Query directly from the custom 'clasificacion' collection
    results = list(mongo.db.clasificacion.find({}, {"_id": 0}).sort("elo", -1).limit(10))
    
    # Add position based on sorted array
    for i, res in enumerate(results):
        res["position"] = i + 1
        # Fallback values if missing
        if "username" not in res:
            res["username"] = "Unknown"
        if "elo" not in res:
            res["elo"] = 0
            
    return jsonify(results), 200



def create_user_and_stats(username, email, hashed_password):
    new_user = {
        "username": username,
        "email": email,
        "password": hashed_password,
        "role": "USER",
        "avatar_url": "",
        "full_char_url": "",
        "xp": 0,
        "level": 1,
        "created_at": datetime.utcnow()
    }

    # Insertar usuario
    result = mongo.db.users.insert_one(new_user)
    user_id = result.inserted_id

    # Crear estadísticas globales
    mongo.db.user_global_stats.insert_one({
        "user_id": user_id,
        "total_wins": 0,
        "total_losses": 0,
        "total_matches": 0,
        "favorite_game_id": None,
        "global_elo": 1000,
        "global_rank": "Unranked"
    })

    # Add to custom 'clasificacion' collection
    mongo.db.clasificacion.insert_one({
        "user_id": user_id,
        "username": username,
        "elo": 1000
    })

    # Obtener todos los juegos activos
    games = list(mongo.db.games.find({"active": True}))

    # Crear stats por cada juego
    for game in games:
        mongo.db.user_game_stats.insert_one({
            "user_id": user_id,
            "game_id": game["_id"],
            "wins": 0,
            "losses": 0,
            "elo": 1000,
            "rank": "Unranked"
        })
    
    return user_id

# =========================
# EMAIL VERIFICATION ENDPOINTS
# =========================

@app.route("/auth/request-verification", methods=["POST"])
def request_verification():
<<<<<<< HEAD
    try:
        data = request.json
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")

        if not username or not email or not password:
            return jsonify({"msg": "Missing required fields"}), 400

        # Basic validations
        if mongo.db.users.find_one({"email": email}):
            return jsonify({"msg": "Email already registered"}), 400
        
        if mongo.db.users.find_one({"username": username}):
            return jsonify({"msg": "Username already taken"}), 400

        # Generate 6-digit code
        code = f"{random.randint(100000, 999999)}"
        
        # Store pending registration (expires in 2 minutes)
        hashed_password = generate_password_hash(password)
        expires_at = datetime.utcnow() + timedelta(minutes=2)
        
        mongo.db.pending_registrations.update_one(
            {"email": email},
            {"$set": {
                "username": username,
                "password": hashed_password,
                "code": code,
                "expires_at": expires_at
            }},
            upsert=True
        )

        # Send email
        if send_verification_email(email, code):
            return jsonify({"msg": "Verification code sent to email"}), 200
        else:
            return jsonify({"msg": "Error sending email. Please check API logs."}), 500
            
    except Exception as e:
        print(f"CRITICAL ERROR in request_verification: {e}")
        return jsonify({"msg": f"Internal Server Error: {str(e)}"}), 500
=======
    data = request.json
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"msg": "Missing required fields"}), 400

    # Basic validations
    if mongo.db.users.find_one({"email": email}):
        return jsonify({"msg": "Email already registered"}), 400
    
    if mongo.db.users.find_one({"username": username}):
        return jsonify({"msg": "Username already taken"}), 400

    # Generate 6-digit code
    code = f"{random.randint(100000, 999999)}"
    
    # Store pending registration (expires in 2 minutes)
    hashed_password = generate_password_hash(password)
    expires_at = datetime.utcnow() + timedelta(minutes=2)
    
    mongo.db.pending_registrations.update_one(
        {"email": email},
        {"$set": {
            "username": username,
            "password": hashed_password,
            "code": code,
            "expires_at": expires_at
        }},
        upsert=True
    )

    # Send email
    if send_verification_email(email, code):
        return jsonify({"msg": "Verification code sent to email"}), 200
    else:
        return jsonify({"msg": "Error sending email. Please try again."}), 500
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f

@app.route("/auth/verify-registration", methods=["POST"])
def verify_registration():
    data = request.json
    email = data.get("email")
    code = data.get("code")

    if not email or not code:
        return jsonify({"msg": "Email and code are required"}), 400

    pending = mongo.db.pending_registrations.find_one({"email": email})

    if not pending:
        return jsonify({"msg": "No pending registration found for this email"}), 404

    if pending["code"] != str(code):
        return jsonify({"msg": "Invalid verification code"}), 400

    if datetime.utcnow() > pending["expires_at"]:
        return jsonify({"msg": "Verification code has expired"}), 400

    # Code is valid! Create the user
    user_id = create_user_and_stats(
        pending["username"], 
        email, 
        pending["password"]
    )

    # Clear pending entry
    mongo.db.pending_registrations.delete_one({"email": email})

    return jsonify({"msg": "User registered successfully", "user_id": str(user_id)}), 201

# =========================
# REGISTER (KEEPING FOR COMPATIBILITY BUT INTERNAL LOGIC REFACTORED)
# =========================
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"msg": "Missing required fields"}), 400

    if mongo.db.users.find_one({"email": email}):
        return jsonify({"msg": "Email already registered"}), 400

    hashed_password = generate_password_hash(password)
    user_id = create_user_and_stats(username, email, hashed_password)

    return jsonify({"msg": "User registered successfully", "user_id": str(user_id)}), 201


# =========================
# LOGIN
# =========================
@app.route("/login", methods=["POST"])
def login():
    data = request.json

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"msg": "Missing email or password"}), 400

    user = mongo.db.users.find_one({"email": email})

    if not user:
        return jsonify({"msg": "User not found"}), 404

    if not check_password_hash(user["password"], password):
        return jsonify({"msg": "Invalid credentials"}), 401

    access_token = create_access_token(identity=str(user["_id"]))

    return jsonify({
        "access_token": access_token,
        "username": user["username"],
        "role": user["role"]
    }), 200
# =========================
# JWT
# =========================
@app.route("/profile", methods=["GET"])
@jwt_required()
def profile():
    user_id = get_jwt_identity()
    user = mongo.db.users.find_one({"_id": ObjectId(user_id)})

    if not user:
        return jsonify({"msg": "User not found"}), 404

    return jsonify({
        "username": user["username"],
        "email": user["email"],
        "role": user["role"]
    }), 200

# =========================
# FRIENDS SYSTEM
# =========================

@app.route("/friends/request", methods=["POST"])
@jwt_required()
def send_friend_request():
    current_user_id = get_jwt_identity()
    data = request.json
    target_username = data.get("username")

    if not target_username:
        return jsonify({"msg": "Username required"}), 400

    target_user = mongo.db.users.find_one({"username": target_username})
    if not target_user:
        return jsonify({"msg": "User not found"}), 404

    target_id = target_user["_id"]

    if str(target_id) == current_user_id:
        return jsonify({"msg": "You cannot add yourself"}), 400

    # Check existing relationship
    existing = mongo.db.friends.find_one({
        "$or": [
            {"requester": ObjectId(current_user_id), "recipient": target_id},
            {"requester": target_id, "recipient": ObjectId(current_user_id)}
        ]
    })

    if existing:
        if existing["status"] == "accepted":
            return jsonify({"msg": "Already friends"}), 400
        return jsonify({"msg": "Request already pending"}), 400

    mongo.db.friends.insert_one({
        "requester": ObjectId(current_user_id),
        "recipient": target_id,
        "status": "pending",
        "created_at": datetime.utcnow()
    })

    return jsonify({"msg": "Friend request sent"}), 201

@app.route("/friends/pending", methods=["GET"])
@jwt_required()
def get_pending_requests():
    current_user_id = get_jwt_identity()
    
    pending = list(mongo.db.friends.find({
        "recipient": ObjectId(current_user_id),
        "status": "pending"
    }))

    requests = []
    for req in pending:
        user = mongo.db.users.find_one({"_id": req["requester"]})
        if user:
            requests.append({
                "id": str(req["_id"]),
                "sender_id": str(user["_id"]),
                "username": user["username"]
            })
    
    return jsonify(requests), 200

@app.route("/friends/accept", methods=["POST"])
@jwt_required()
def accept_friend_request():
    current_user_id = get_jwt_identity()
    data = request.json
    request_id = data.get("request_id")

    res = mongo.db.friends.update_one(
        {"_id": ObjectId(request_id), "recipient": ObjectId(current_user_id)},
        {"$set": {"status": "accepted"}}
    )

    if res.modified_count == 0:
        return jsonify({"msg": "Request not found"}), 404

    return jsonify({"msg": "Friend request accepted"}), 200

@app.route("/friends/reject", methods=["POST"])
@jwt_required()
def reject_friend_request():
    current_user_id = get_jwt_identity()
    data = request.json
    request_id = data.get("request_id")

    res = mongo.db.friends.delete_one({
        "_id": ObjectId(request_id),
        "$or": [
            {"recipient": ObjectId(current_user_id)},
            {"requester": ObjectId(current_user_id)}
        ]
    })

    if res.deleted_count == 0:
        return jsonify({"msg": "Request not found"}), 404

    return jsonify({"msg": "Friend request rejected/cancelled"}), 200

@app.route("/friends/list", methods=["GET"])
@jwt_required()
def list_friends():
    current_user_id = get_jwt_identity()
    
    friendships = list(mongo.db.friends.find({
        "$or": [
            {"requester": ObjectId(current_user_id), "status": "accepted"},
            {"recipient": ObjectId(current_user_id), "status": "accepted"}
        ]
    }))

    friends_list = []
    for f in friendships:
        friend_id = f["recipient"] if str(f["requester"]) == current_user_id else f["requester"]
        user = mongo.db.users.find_one({"_id": friend_id})
        stats = mongo.db.user_global_stats.find_one({"user_id": friend_id})

        if user:
            # Online = activo en los últimos 5 minutos
            from datetime import timedelta
            now = datetime.utcnow()
            five_min_ago = now - timedelta(minutes=5)
            last_active = user.get("last_active")
            is_online = last_active and last_active >= five_min_ago

            friends_list.append({
                "id": str(user["_id"]),
                "username": user["username"],
                "avatar_url": user.get("avatar_url", ""),
                "rank": stats.get("global_rank", "Unranked") if stats else "Unranked",
                "elo": stats.get("global_elo", 1000) if stats else 1000,
                "online": bool(is_online)
            })
    
    return jsonify(friends_list), 200

@app.route("/friends/ranking", methods=["GET"])
@jwt_required()
def friends_ranking():
    current_user_id = get_jwt_identity()
    
    # Get friends IDs
    friendships = list(mongo.db.friends.find({
        "$or": [
            {"requester": ObjectId(current_user_id), "status": "accepted"},
            {"recipient": ObjectId(current_user_id), "status": "accepted"}
        ]
    }))

    ids = [ObjectId(current_user_id)]
    for f in friendships:
        friend_id = f["recipient"] if str(f["requester"]) == current_user_id else f["requester"]
        ids.append(friend_id)

    # Fetch stats of all these users
    rankings = list(mongo.db.user_global_stats.find({"user_id": {"$in": ids}}).sort("global_elo", -1))

    result = []
    for rank in rankings:
        user = mongo.db.users.find_one({"_id": rank["user_id"]})
        if user:
            result.append({
                "username": user["username"],
                "elo": rank.get("global_elo", 1000),
                "rank": rank.get("global_rank", "Unranked"),
                "is_me": str(user["_id"]) == current_user_id
            })

    return jsonify(result), 200

# =========================
# MATCHMAKING SYSTEM
# =========================

@app.route("/matchmaking/join", methods=["POST"])
@jwt_required()
def join_matchmaking():
    user_id = get_jwt_identity()
    data = request.json
    selected_game_slugs = data.get("games", [])

    if not selected_game_slugs:
        return jsonify({"msg": "Choose at least one game"}), 400

    # Get game IDs from slugs
    games = list(mongo.db.games.find({"slug": {"$in": selected_game_slugs}}))
    game_ids = [g["_id"] for g in games]

    # Check if already in queue or active match
    existing = mongo.db.matchmaking_queue.find_one({"user_id": ObjectId(user_id)})
    if existing:
        return jsonify({"msg": "Already in queue"}), 400

    active = mongo.db.active_matches.find_one({
        "$or": [
            {"player1_id": ObjectId(user_id)},
            {"player2_id": ObjectId(user_id)}
        ],
        "status": "playing"
    })
    if active:
        return jsonify({"msg": "Already in an active match"}), 400

    # Logic to find opponent immediately
    opponent = mongo.db.matchmaking_queue.find_one({
        "user_id": {"$ne": ObjectId(user_id)},
        "game_ids": {"$in": game_ids}
    })

    if opponent:
        # Match found! Match on the first common game
        common_game_id = next(gid for gid in game_ids if gid in opponent["game_ids"])
        
        # Remove opponent from queue
        mongo.db.matchmaking_queue.delete_one({"_id": opponent["_id"]})
        
        # Create active match
        match_id = mongo.db.active_matches.insert_one({
            "player1_id": opponent["user_id"],
            "player2_id": ObjectId(user_id),
            "game_id": common_game_id,
            "status": "playing",
            "created_at": datetime.utcnow(),
            "reports": []
        }).inserted_id

        return jsonify({"msg": "Match found!", "match_id": str(match_id)}), 200

    # If no opponent, join queue
    mongo.db.matchmaking_queue.insert_one({
        "user_id": ObjectId(user_id),
        "game_ids": game_ids,
        "joined_at": datetime.utcnow()
    })

    return jsonify({"msg": "Joined queue"}), 201

@app.route("/matchmaking/status", methods=["GET"])
@jwt_required()
def matchmaking_status():
    user_id = get_jwt_identity()
    
    # Check if user is in an active match
    match = mongo.db.active_matches.find_one({
        "$or": [
            {"player1_id": ObjectId(user_id)},
            {"player2_id": ObjectId(user_id)}
        ],
        "status": "playing"
    })

    if match:
        opponent_id = match["player2_id"] if str(match["player1_id"]) == user_id else match["player1_id"]
        opponent = mongo.db.users.find_one({"_id": opponent_id})
        user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
        game = mongo.db.games.find_one({"_id": match["game_id"]})
        
        return jsonify({
            "status": "match_found",
            "match_id": str(match["_id"]),
            "opponent_name": opponent["username"],
            "opponent_avatar": opponent.get("avatar_url", ""),
            "opponent_full": opponent.get("full_char_url", ""),
            "player_avatar": user.get("avatar_url", ""),
            "player_full": user.get("full_char_url", ""),
            "game_name": game["name"],
            "game_slug": game["slug"],
            "created_at": match["created_at"].isoformat()
        }), 200

    # Check if in queue
    in_queue = mongo.db.matchmaking_queue.find_one({"user_id": ObjectId(user_id)})
    if in_queue:
        return jsonify({"status": "in_queue"}), 200

    return jsonify({"status": "idle"}), 200

@app.route("/matchmaking/cancel", methods=["POST"])
@jwt_required()
def cancel_matchmaking():
    user_id = get_jwt_identity()
    mongo.db.matchmaking_queue.delete_one({"user_id": ObjectId(user_id)})
    return jsonify({"msg": "Matchmaking cancelled"}), 200

@app.route("/matchmaking/report", methods=["POST"])
@jwt_required()
def report_match_result():
    user_id = get_jwt_identity()
    data = request.json
    match_id = data.get("match_id")
    result = data.get("result") # "win" or "loss"

    if result not in ["win", "loss"]:
        return jsonify({"msg": "Invalid result"}), 400

    match = mongo.db.active_matches.find_one({"_id": ObjectId(match_id), "status": "playing"})
    if not match:
        return jsonify({"msg": "Match not found or already finished"}), 404

    # Save report
    mongo.db.active_matches.update_one(
        {"_id": ObjectId(match_id)},
        {"$push": {"reports": {"user_id": ObjectId(user_id), "result": result}}}
    )

    # Check if both have reported
    match = mongo.db.active_matches.find_one({"_id": ObjectId(match_id)})
    if len(match["reports"]) == 2:
        report1 = match["reports"][0]
        report2 = match["reports"][1]

        # Valid result if one reports win and other reports loss
        is_consistent = (report1["result"] == "win" and report2["result"] == "loss") or \
                        (report1["result"] == "loss" and report2["result"] == "win")

        if is_consistent:
            # Process result using existing /match logic or similar
            mongo.db.active_matches.update_one({"_id": ObjectId(match_id)}, {"$set": {"status": "finished"}})
            
            # Use current_user reporting as reference to call the internal processing
            winner_report = report1 if report1["result"] == "win" else report2
            loser_report = report1 if report1["result"] == "loss" else report2
            
            # Logic to update ELO (simplified version of /match endpoint)
            # For simplicity, we can let the frontend trigger a call to /match but better do it here
            game = mongo.db.games.find_one({"_id": match["game_id"]})
            
            # Trigger stats update for both
            process_match_stats(str(winner_report["user_id"]), str(loser_report["user_id"]), game["slug"], "win")
            
            return jsonify({"msg": "Result processed successfully", "status": "success"}), 200
        else:
            # Conflict!
            mongo.db.active_matches.update_one({"_id": ObjectId(match_id)}, {"$set": {"status": "disputed"}})
            return jsonify({"msg": "Conflict in reports. Screenshots needed.", "status": "disputed"}), 200

    return jsonify({"msg": "Report received. Waiting for opponent."}), 200

def process_match_stats(player_id, opponent_id, game_slug, result):
    # This is a helper that reuses the logic from /match route but without requiring a request
    game = mongo.db.games.find_one({"slug": game_slug})
    
    player_stats = mongo.db.user_game_stats.find_one({
        "user_id": ObjectId(player_id),
        "game_id": game["_id"]
    })
    opponent_stats = mongo.db.user_game_stats.find_one({
        "user_id": ObjectId(opponent_id),
        "game_id": game["_id"]
    })

    player_elo = player_stats["elo"]
    opponent_elo = opponent_stats["elo"]

    new_player_elo = calculate_elo(player_elo, opponent_elo, 1 if result == "win" else 0)
    new_opponent_elo = calculate_elo(opponent_elo, player_elo, 0 if result == "win" else 1)

    # XP and Leveling
    pxp_gain = 25 if result == "win" else 10
    oxp_gain = 10 if result == "win" else 25
    
    mongo.db.users.update_one({"_id": ObjectId(player_id)}, {"$inc": {"xp": pxp_gain}})
    mongo.db.users.update_one({"_id": ObjectId(opponent_id)}, {"$inc": {"xp": oxp_gain}})
    
    # Update stats
    mongo.db.user_game_stats.update_one({"_id": player_stats["_id"]}, {
        "$set": {"elo": new_player_elo, "rank": get_rank_from_elo(new_player_elo)},
        "$inc": {"wins": 1 if result == "win" else 0, "losses": 0 if result == "win" else 1}
    })
    mongo.db.user_game_stats.update_one({"_id": opponent_stats["_id"]}, {
        "$set": {"elo": new_opponent_elo, "rank": get_rank_from_elo(new_opponent_elo)},
        "$inc": {"wins": 0 if result == "win" else 1, "losses": 1 if result == "win" else 0}
    })

    # Save to history
    now = datetime.utcnow()
    mongo.db.matches.insert_one({
        "player_id": ObjectId(player_id), "opponent_id": ObjectId(opponent_id),
        "game_id": game["_id"], "result": "WIN" if result == "win" else "LOSS",
        "elo_before": player_elo, "elo_after": new_player_elo, "created_at": now
    })
    mongo.db.matches.insert_one({
        "player_id": ObjectId(opponent_id), "opponent_id": ObjectId(player_id),
        "game_id": game["_id"], "result": "LOSS" if result == "win" else "WIN",
        "elo_before": opponent_elo, "elo_after": new_opponent_elo, "created_at": now
    })

    recalculate_global_stats(player_id)
    recalculate_global_stats(opponent_id)

# =========================
# TOURNAMENTS SYSTEM
# =========================

@app.route("/tournaments", methods=["GET"])
@jwt_required()
def get_tournaments():
    user_id = get_jwt_identity()
    tournaments_cursor = mongo.db.tournaments.find({"status": {"$in": ["open", "in_progress"]}})
    tournaments = []
    
    for t in tournaments_cursor:
        tournaments.append({
            "id": str(t["_id"]),
            "name": t.get("name"),
            "game_name": t.get("game_name"),
            "participants_count": len(t.get("participants", [])),
            "max_participants": t.get("max_participants", 8),
            "status": t.get("status"),
            "prize": t.get("prize", "$0"),
            "start_date": t.get("start_date"),
            "is_joined": ObjectId(user_id) in t.get("participants", [])
        })
    
    return jsonify(tournaments), 200

@app.route("/tournaments/create", methods=["POST"])
@jwt_required()
def create_tournament():
    user_id = get_jwt_identity()
    data = request.json
    
    name = data.get("name")
    game_name = data.get("game_name")
    max_participants = data.get("max_participants", 8)
    prize = data.get("prize", "$0")
    
    if not name or not game_name:
        return jsonify({"msg": "Name and game name are required"}), 400
    
    new_tournament = {
        "name": name,
        "game_name": game_name,
        "max_participants": max_participants,
        "participants": [ObjectId(user_id)],
        "status": "open",
        "prize": prize,
        "created_by": ObjectId(user_id),
        "created_at": datetime.utcnow(),
        "bracket": [] # To be generated when starts
    }
    
    res = mongo.db.tournaments.insert_one(new_tournament)
    return jsonify({"msg": "Tournament created", "id": str(res.inserted_id)}), 201

@app.route("/tournaments/<tournament_id>/join", methods=["POST"])
@jwt_required()
def join_tournament(tournament_id):
    user_id = get_jwt_identity()
    
    t = mongo.db.tournaments.find_one({"_id": ObjectId(tournament_id)})
    if not t:
        return jsonify({"msg": "Tournament not found"}), 404
    
    if t["status"] != "open":
        return jsonify({"msg": "Tournament is not open for joining"}), 400
    
    if ObjectId(user_id) in t["participants"]:
        return jsonify({"msg": "Already joined"}), 400
    
    if len(t["participants"]) >= t["max_participants"]:
        return jsonify({"msg": "Tournament is full"}), 400
    
    mongo.db.tournaments.update_one(
        {"_id": ObjectId(tournament_id)},
        {"$push": {"participants": ObjectId(user_id)}}
    )
    
    # If full, start tournament and generate initial bracket
    updated_t = mongo.db.tournaments.find_one({"_id": ObjectId(tournament_id)})
    if len(updated_t["participants"]) >= updated_t["max_participants"]:
        generate_bracket(tournament_id)
        
    return jsonify({"msg": "Joined successfully"}), 200

@app.route("/tournaments/<tournament_id>/bracket", methods=["GET"])
@jwt_required()
def get_tournament_bracket(tournament_id):
    t = mongo.db.tournaments.find_one({"_id": ObjectId(tournament_id)})
    if not t:
        return jsonify({"msg": "Tournament not found"}), 404
    
    # Enrich bracket with usernames
    bracket = t.get("bracket", [])
    for match in bracket:
        p1 = mongo.db.users.find_one({"_id": match.get("player1_id")})
        p2 = mongo.db.users.find_one({"_id": match.get("player2_id")})
        match["player1_name"] = p1["username"] if p1 else "TBD"
        match["player2_name"] = p2["username"] if p2 else "TBD"
        # Convert IDs to strings for JSON
        match["player1_id"] = str(match["player1_id"]) if match.get("player1_id") else None
        match["player2_id"] = str(match["player2_id"]) if match.get("player2_id") else None

    return jsonify({
        "name": t["name"],
        "game_name": t["game_name"],
        "status": t["status"],
        "bracket": bracket,
        "participants_count": len(t["participants"]),
        "max_participants": t["max_participants"]
    }), 200

def generate_bracket(tournament_id):
    t = mongo.db.tournaments.find_one({"_id": ObjectId(tournament_id)})
    participants = t["participants"]
    import random
    random.shuffle(participants)
    
    bracket = []
    # Simple 8-player bracket generation (only Quarter-finals for now)
    # In a real app, this would be more complex and recursive
    for i in range(0, len(participants), 2):
        bracket.append({
            "id": i // 2 + 1,
            "round": "Quarter-finals",
            "player1_id": participants[i],
            "player2_id": participants[i+1] if i+1 < len(participants) else None,
            "score1": 0,
            "score2": 0,
            "winner_id": None
        })
    
    mongo.db.tournaments.update_one(
        {"_id": ObjectId(tournament_id)},
        {"$set": {"status": "in_progress", "bracket": bracket}}
    )

if __name__ == "__main__":
    app.run(debug=True)
