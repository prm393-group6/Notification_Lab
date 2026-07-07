import 'package:flutter/material.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:notification/login_screen.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  try {
    await Firebase.initializeApp();
    print("✅ Khởi tạo Firebase THÀNH CÔNG");
  } catch (e) {
    print("❌ LỖI Khởi tạo Firebase: $e");
  }

  try {
    await Supabase.initialize(
      url: 'https://ccrunmkbzojvtphckplt.supabase.co',
      anonKey: 'sb_publishable_H9nTHL0mwqCy0QkUoCDbww_A7Xl9rlP',
    );
    print("✅ Khởi tạo Supabase THÀNH CÔNG");
  } catch (e) {
    print("❌ LỖI Khởi tạo Supabase: $e");
  }

  runApp(
    const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: LoginScreen(),
    ),
  );
}