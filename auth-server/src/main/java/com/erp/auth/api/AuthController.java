
package com.erp.auth.api;

import com.erp.auth.repo.*;
import com.erp.auth.domain.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import io.jsonwebtoken.*;
import java.util.Date;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class AuthController {
	private final UserAccountRepo users;
	private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
	private final String SECRET = "0123456789ABCDEF0123456789ABCDEF-JUNIOR123"; // DEMO ONLY

	@PostMapping("/token")
	public java.util.Map<String, Object> token(@RequestBody java.util.Map<String, String> body) {
		String u = body.get("username");
		String p = body.get("password");
		var user = users.findByUsername(u).orElseThrow(() -> new RuntimeException("invalid_credentials"));
		boolean ok = user.getPasswordHash().startsWith("$2a$") ? encoder.matches(p, user.getPasswordHash())
				: p.equals(user.getPasswordHash());
		if (!ok)
			throw new RuntimeException("invalid_credentials");
		long now = System.currentTimeMillis();
		String jwt = Jwts.builder().setSubject(u).setIssuer("auth-local").setIssuedAt(new Date(now))
				.setExpiration(new Date(now + 3600_000))
				.signWith(io.jsonwebtoken.security.Keys.hmacShaKeyFor(SECRET.getBytes()), SignatureAlgorithm.HS256)
				.compact();
		return java.util.Map.of("access_token", jwt, "token_type", "Bearer", "expires_in", 3600);
	}
}
