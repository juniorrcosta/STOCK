
package com.erp.stock.config;

import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.*;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.oauth2.jwt.*;
import javax.crypto.spec.SecretKeySpec;
import javax.crypto.SecretKey;
import org.springframework.security.web.header.writers.frameoptions.XFrameOptionsHeaderWriter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
	private static final String SECRET = "0123456789ABCDEF0123456789ABCDEF-JUNIOR123";

	@Bean
	SecurityFilterChain security(HttpSecurity http) throws Exception {
		http.cors(c -> {
		}).csrf(cs -> cs.disable());
		http.headers(h -> h.addHeaderWriter(
				new XFrameOptionsHeaderWriter(XFrameOptionsHeaderWriter.XFrameOptionsMode.SAMEORIGIN)));
		http.authorizeHttpRequests(auth -> auth.requestMatchers("/h2-console/**", "/api/ping", "/v3/api-docs/**",
				"/swagger-ui/**", "/swagger-ui.html", "/actuator/**").permitAll().anyRequest().authenticated());
		http.oauth2ResourceServer(oauth -> oauth.jwt(jwt -> jwt.decoder(jwtDecoder())));
		return http.build();
	}

	@Bean
	JwtDecoder jwtDecoder() {
		SecretKey key = new SecretKeySpec(SECRET.getBytes(), "HmacSHA256");
		return NimbusJwtDecoder.withSecretKey(key).build();
	}
}
