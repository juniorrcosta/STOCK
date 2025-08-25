
package com.erp.auth.config;

import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.*;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.header.writers.frameoptions.XFrameOptionsHeaderWriter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
	@Bean
	SecurityFilterChain filter(HttpSecurity http) throws Exception {
		http.cors(c -> {
		}).csrf(cs -> cs.disable());
		http.headers(h -> h.addHeaderWriter(
				new XFrameOptionsHeaderWriter(XFrameOptionsHeaderWriter.XFrameOptionsMode.SAMEORIGIN)));
		http.authorizeHttpRequests(a -> a.requestMatchers("/h2-console/**", "/v3/api-docs/**", "/swagger-ui/**",
				"/swagger-ui.html", "/actuator/**", "/auth/**").permitAll().anyRequest().authenticated());
		return http.build();
	}
}
